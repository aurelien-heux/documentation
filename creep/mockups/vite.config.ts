import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { viteSingleFile } from "vite-plugin-singlefile"

// Builds the mockups into one self-contained index.html (fonts, CSS and JS inlined).
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  // @aitoolbox/react is linked from packages/aitoolbox-react: keep one copy of React.
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) }, dedupe: ["react", "react-dom"] },
  // The design system and its font are read from packages/aitoolbox-react.
  server: { fs: { allow: ["../.."] } },
  build: { assetsInlineLimit: 100_000_000, cssCodeSplit: false, chunkSizeWarningLimit: 4000 },
})
