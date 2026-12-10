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
    ".cm-content": { padding: "10px 0", caretColor: "#5b9dff" },
    ".cm-line": { padding: "0 14px 0 6px" },
    "&.cm-focused": { outline: "none" },
    ".cm-cursor, .cm-dropCursor": { borderLeftColor: "#5b9dff", borderLeftWidth: "2px" },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, ::selection":
      { backgroundColor: "rgb(91 157 255 / 0.22) !important" },
    ".cm-activeLine": { backgroundColor: "rgb(255 255 255 / 0.025)" },
    ".cm-gutters": {
      backgroundColor: "transparent",
      color: "#4a4a4a",
      border: "none",
      fontFamily: "var(--font-mono)",
      fontSize: "12px",
    },
    ".cm-lineNumbers .cm-gutterElement": { padding: "0 6px 0 14px", minWidth: "36px" },
    ".cm-activeLineGutter": { backgroundColor: "transparent", color: "#a1a1a1" },
    ".cm-foldGutter .cm-gutterElement": { color: "#444" },
    ".cm-matchingBracket": { backgroundColor: "rgb(91 157 255 / 0.18)", outline: "1px solid rgb(91 157 255 / 0.4)" },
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
    ".cm-tooltip-autocomplete > ul > li[aria-selected]": { backgroundColor: "rgb(91 157 255 / 0.18)", color: "#fff" },
    ".cm-completionDetail": { color: "#6b6b6b", fontStyle: "normal", marginLeft: "1em" },
    ".cm-completionIcon": { opacity: 0.5 },
    ".cm-diagnostic": { padding: "6px 10px", fontFamily: "var(--font-sans)", fontSize: "12.5px" },
    ".cm-diagnostic-error": { borderLeft: "2px solid #f2555a" },
    ".cm-lintRange-error": {
      backgroundImage: "none",
      textDecoration: "underline wavy #f2555a",
      textUnderlineOffset: "3px",
    },
    ".cm-error-line": { backgroundColor: "rgb(242 85 90 / 0.09)", boxShadow: "inset 2px 0 0 #f2555a" },
    ".cm-step-line": { backgroundColor: "rgb(91 157 255 / 0.13)", boxShadow: "inset 2px 0 0 #5b9dff" },
    ".cm-prev-line": { backgroundColor: "rgb(255 255 255 / 0.035)", boxShadow: "inset 2px 0 0 #3a3a3a" },
    ".cm-picked-line": { backgroundColor: "rgb(245 165 36 / 0.1)", boxShadow: "inset 2px 0 0 #f5a524" },
    ".cm-panels": { backgroundColor: "#111", color: "#ededed", borderColor: "#222" },
  },
  { dark: true },
);

const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.operatorKeyword, t.definitionKeyword, t.moduleKeyword], color: "#ff7b9c" },
  { tag: [t.bool, t.null, t.self], color: "#ff9e64" },
  { tag: [t.number], color: "#ff9e64" },
  { tag: [t.string, t.special(t.string)], color: "#9ece6a" },
  { tag: [t.comment, t.lineComment], color: "#5c6370", fontStyle: "italic" },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "#7cb1ff" },
  { tag: [t.definition(t.function(t.variableName))], color: "#7cb1ff", fontWeight: "500" },
  { tag: [t.className, t.definition(t.className)], color: "#e0af68" },
  { tag: [t.standard(t.variableName)], color: "#56c8d8" },
  { tag: [t.propertyName], color: "#c0caf5" },
  { tag: [t.operator, t.punctuation, t.bracket], color: "#9aa0a6" },
  { tag: [t.variableName], color: "#e4e4e4" },
  { tag: [t.escape], color: "#ff9e64" },
  { tag: t.invalid, color: "#f2555a" },
]);

export const editorHighlight = syntaxHighlighting(highlight);
