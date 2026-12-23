import { EditorView } from "@codemirror/view";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags as t } from "@lezer/highlight";

export const editorTheme = EditorView.theme(
  {
    "&": {
      color: "#e4e4e4",
      backgroundColor: "transparent",
      fontSize: "13px",
      height: "100%",
    },
    ".cm-scroller": {
      fontFamily: "var(--font-mono)",
      lineHeight: "1.65",
      fontVariantLigatures: "none",
    },
    ".cm-content": { padding: "10px 0", caretColor: "#ffd43b" },
    ".cm-line": { padding: "0 14px 0 6px" },
    "&.cm-focused": { outline: "none" },
    ".cm-cursor, .cm-dropCursor": { borderLeftColor: "#ffd43b", borderLeftWidth: "2px" },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, ::selection":
      { backgroundColor: "rgb(255 212 59 / 0.2) !important" },
    ".cm-activeLine": { backgroundColor: "rgb(255 255 255 / 0.025)" },
    ".cm-gutters": {
      backgroundColor: "transparent",
      color: "#626262",
      border: "none",
      fontFamily: "var(--font-mono)",
      fontSize: "12px",
    },
    ".cm-lineNumbers .cm-gutterElement": { padding: "0 6px 0 14px", minWidth: "36px" },
    ".cm-activeLineGutter": { backgroundColor: "transparent", color: "#a1a1a1" },
    ".cm-foldGutter .cm-gutterElement": { color: "#444" },
    ".cm-matchingBracket": { backgroundColor: "rgb(255 212 59 / 0.14)", outline: "1px solid rgb(255 212 59 / 0.4)" },
    ".cm-searchMatch": { backgroundColor: "rgb(245 165 36 / 0.25)" },
    ".cm-tooltip": {
      backgroundColor: "#161616",
      border: "1px solid #2e2e2e",
      borderRadius: "6px",
      boxShadow: "0 8px 24px rgb(0 0 0 / 0.5)",
      overflow: "hidden",
    },
    ".cm-tooltip-autocomplete > ul": { fontFamily: "var(--font-mono)", fontSize: "12.5px", maxHeight: "16em" },
    ".cm-tooltip-autocomplete > ul > li": { padding: "2px 10px !important" },
    ".cm-tooltip-autocomplete > ul > li[aria-selected]": { backgroundColor: "rgb(255 212 59 / 0.16)", color: "#fff" },
    ".cm-completionDetail": { color: "#6b6b6b", fontStyle: "normal", marginLeft: "1em" },
    ".cm-completionIcon": { opacity: 0.5 },
    ".cm-diagnostic": { padding: "6px 10px", fontFamily: "var(--font-sans)", fontSize: "12.5px" },
    ".cm-diagnostic-error": { borderLeft: "2px solid #ff5c5c" },
    ".cm-lintRange-error": {
      backgroundImage: "none",
      textDecoration: "underline wavy #ff5c5c",
      textUnderlineOffset: "3px",
    },
    ".cm-error-line": { backgroundColor: "rgb(255 92 92 / 0.09)", boxShadow: "inset 2px 0 0 #ff5c5c" },
    ".cm-step-line": { backgroundColor: "rgb(255 212 59 / 0.14) !important", boxShadow: "inset 2px 0 0 #ffd43b" },
    ".cm-prev-line": { backgroundColor: "rgb(255 255 255 / 0.035)", boxShadow: "inset 2px 0 0 #3a3a3a" },
    ".cm-picked-line": { backgroundColor: "rgb(255 212 59 / 0.16) !important", boxShadow: "inset 2px 0 0 #ffd43b" },
    ".cm-panels": { backgroundColor: "#111", color: "#ededed", borderColor: "#222" },
  },
  { dark: true },
);

const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.operatorKeyword, t.definitionKeyword, t.moduleKeyword], color: "#ff8b8b" },
  { tag: [t.bool, t.null, t.self], color: "#e3a1ff" },
  { tag: [t.number], color: "#e3a1ff" },
  { tag: [t.string, t.special(t.string)], color: "#a6d189" },
  { tag: [t.comment, t.lineComment], color: "#85837c", fontStyle: "italic" },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "#8cb8ff" },
  { tag: [t.definition(t.function(t.variableName))], color: "#8cb8ff", fontWeight: "500" },
  { tag: [t.className, t.definition(t.className)], color: "#7fd6c2" },
  { tag: [t.standard(t.variableName)], color: "#7fd6c2" },
  { tag: [t.propertyName], color: "#c0caf5" },
  { tag: [t.operator, t.punctuation, t.bracket], color: "#9aa0a6" },
  { tag: [t.variableName], color: "#e4e4e4" },
  { tag: [t.escape], color: "#e3a1ff" },
  { tag: t.invalid, color: "#ff5c5c" },
]);

export const editorHighlight = syntaxHighlighting(highlight);
