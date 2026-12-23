import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import mdx from "@mdx-js/rollup";
import { fileURLToPath } from "node:url";
import remarkGfm from "remark-gfm";
import rehypeCodeMeta from "./src/content/rehype-code-meta";

// Cross-origin isolation: enables SharedArrayBuffer, which we use for
// interrupting Python (Stop button / timeout) and for synchronous input().
const isolation = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "require-corp",
};

export default defineConfig({
  // GitHub Pages serves the site from /<repository>/; everywhere else it lives at the root.
  base: process.env.PAGES_BASE ?? "/",
  plugins: [
    { enforce: "pre", ...mdx({ remarkPlugins: [remarkGfm], rehypePlugins: [rehypeCodeMeta], providerImportSource: "@mdx-js/react" }) },
    react({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
    tailwind(),
  ],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: { headers: isolation },
  preview: { headers: isolation },
  worker: { format: "es" },
  // MDX lessons load lazily; pre-bundle their runtime deps so Vite never re-optimizes mid-session.
  optimizeDeps: { include: ["@mdx-js/react", "react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"] },
  build: {
    target: "es2022",
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          editor: [
            "@codemirror/state",
            "@codemirror/view",
            "@codemirror/language",
            "@codemirror/commands",
            "@codemirror/autocomplete",
            "@codemirror/lint",
            "@codemirror/search",
            "@codemirror/lang-python",
          ],
          motion: ["framer-motion"],
          content: ["yaml", "zod", "marked"],
        },
      },
    },
  },
});
