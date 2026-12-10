import { useEffect, useRef } from "react";
import { Compartment, EditorState, RangeSetBuilder, StateEffect, StateField } from "@codemirror/state";
import {
  Decoration,
  EditorView,
  drawSelection,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
  placeholder as placeholderExt,
  type DecorationSet,
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { bracketMatching, indentOnInput, indentUnit } from "@codemirror/language";
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
import { highlightSelectionMatches, searchKeymap } from "@codemirror/search";
import { lintGutter, setDiagnostics, type Diagnostic } from "@codemirror/lint";
import { python } from "@codemirror/lang-python";
import { editorHighlight, editorTheme } from "./theme";
import { cn } from "@/lib/cn";

export interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  /** 1-based line with an error (from a traceback). */
  error?: { line: number; message: string } | null;
  onRun?: () => void;
  onCheck?: () => void;
  /** Bug-hunt mode: lines are clickable. */
  onLineClick?: (line: number) => void;
  pickedLines?: number[];
  /** Step visualizer: line about to run, and the line that just ran. */
  activeLine?: number | null;
  prevLine?: number | null;
  fill?: boolean;
  lineNumbers?: boolean;
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
}

type Marks = { error: number | null; picked: number[]; active: number | null; prev: number | null };
const setLineMarks = StateEffect.define<Marks>();
const lineMarks = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(deco, tr) {
    deco = deco.map(tr.changes);
    for (const e of tr.effects) {
      if (!e.is(setLineMarks)) continue;
      const { error, picked, active, prev } = e.value;
      const doc = tr.state.doc;
      const byLine = new Map<number, string[]>();
      const add = (l: number | null, cls: string) => {
        if (l && l >= 1 && l <= doc.lines) byLine.set(l, [...(byLine.get(l) ?? []), cls]);
      };
      picked.forEach((l) => add(l, "cm-picked-line"));
      add(error, "cm-error-line");
      if (prev !== active) add(prev, "cm-prev-line");
      add(active, "cm-step-line");
      const marks = [...byLine.entries()].map(([l, c]) => [l, c.join(" ")] as [number, string]);
      marks.sort((a, b) => a[0] - b[0]);
      const b = new RangeSetBuilder<Decoration>();
      for (const [l, cls] of marks) {
        const from = doc.line(l).from;
        b.add(from, from, Decoration.line({ class: cls }));
      }
      deco = b.finish();
    }
    return deco;
  },
  provide: (f) => EditorView.decorations.from(f),
});

export function CodeEditor({
  value,
  onChange,
  readOnly,
  error,
  onRun,
  onCheck,
  onLineClick,
  pickedLines,
  activeLine,
  prevLine,
  fill,
  lineNumbers: showNumbers = true,
  placeholder,
  className,
  ariaLabel,
}: CodeEditorProps) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const cb = useRef({ onChange, onRun, onCheck, onLineClick });
  cb.current = { onChange, onRun, onCheck, onLineClick };
  const ro = useRef(new Compartment());

  useEffect(() => {
    const runKeys = keymap.of([
      { key: "Mod-Enter", preventDefault: true, run: () => (cb.current.onRun?.(), !!cb.current.onRun) },
      {
        key: "Shift-Mod-Enter",
        preventDefault: true,
        run: () => (cb.current.onCheck?.(), !!cb.current.onCheck),
      },
    ]);
    const state = EditorState.create({
      doc: value,
      extensions: [
        runKeys,
        showNumbers ? lineNumbers() : [],
        showNumbers ? highlightActiveLineGutter() : [],
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        autocompletion({ activateOnTyping: true }),
        highlightActiveLine(),
        highlightSelectionMatches(),
        indentUnit.of("    "),
        EditorState.tabSize.of(4),
        keymap.of([
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          ...completionKeymap,
          indentWithTab,
        ]),
        python(),
        editorTheme,
        editorHighlight,
        lintGutter(),
        lineMarks,
        placeholder ? placeholderExt(placeholder) : [],
        ro.current.of([EditorState.readOnly.of(!!readOnly), EditorView.editable.of(!readOnly)]),
        EditorView.contentAttributes.of({ "aria-label": ariaLabel ?? "Редактор кода" }),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) cb.current.onChange?.(u.state.doc.toString());
        }),
        EditorView.domEventHandlers({
          mousedown(e, v) {
            if (!cb.current.onLineClick) return false;
            const pos = v.posAtCoords({ x: e.clientX, y: e.clientY });
            if (pos == null) return false;
            cb.current.onLineClick(v.state.doc.lineAt(pos).number);
            return true;
          },
        }),
      ],
    });
    const v = new EditorView({ state, parent: host.current! });
    view.current = v;
    return () => {
      v.destroy();
      view.current = null;
    };
    // Editor is created once; props are synced by the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // External value changes (reset, load solution)
  useEffect(() => {
    const v = view.current;
    if (!v) return;
    const cur = v.state.doc.toString();
    if (cur !== value) v.dispatch({ changes: { from: 0, to: cur.length, insert: value } });
  }, [value]);

  useEffect(() => {
    view.current?.dispatch({
      effects: ro.current.reconfigure([EditorState.readOnly.of(!!readOnly), EditorView.editable.of(!readOnly)]),
    });
  }, [readOnly]);

  const pickedKey = (pickedLines ?? []).join(",");
  useEffect(() => {
    const v = view.current;
    if (!v) return;
    const doc = v.state.doc;
    const diags: Diagnostic[] = [];
    if (error && error.line >= 1 && error.line <= doc.lines) {
      const ln = doc.line(error.line);
      const text = ln.text;
      const start = ln.from + (text.length - text.trimStart().length);
      diags.push({ from: start, to: Math.max(start, ln.to), severity: "error", message: error.message });
    }
    v.dispatch(setDiagnostics(v.state, diags));
    const effects: StateEffect<unknown>[] = [
      setLineMarks.of({ error: error?.line ?? null, picked: pickedLines ?? [], active: activeLine ?? null, prev: prevLine ?? null }),
    ];
    if (activeLine && activeLine >= 1 && activeLine <= doc.lines) {
      effects.push(EditorView.scrollIntoView(doc.line(activeLine).from, { y: "nearest", yMargin: 40 }));
    }
    v.dispatch({ effects });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error?.line, error?.message, pickedKey, activeLine, prevLine]);

  return (
    <div
      ref={host}
      className={cn("min-w-0", fill && "h-full", className)}
      data-pickable={onLineClick ? "" : undefined}
    />
  );
}
