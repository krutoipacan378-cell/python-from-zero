// Copies the fenced-code "meta" string (```python run) onto the <code> element
// as data-meta, so MDX components can see it.
type Node = { type: string; tagName?: string; data?: { meta?: string }; properties?: Record<string, unknown>; children?: Node[] };

export default function rehypeCodeMeta() {
  return (tree: Node) => {
    const walk = (n: Node) => {
      if (n.type === "element" && n.tagName === "code" && n.data?.meta) {
        n.properties = { ...(n.properties ?? {}), dataMeta: n.data.meta };
      }
      n.children?.forEach(walk);
    };
    walk(tree);
  };
}
