// Library build: dist/index.js (ESM). Styles are shipped as source CSS (src/styles) for the app's Tailwind to compile.
import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

const external = [/^react($|\/)/, /^react-dom($|\/)/, /^radix-ui/, /^@radix-ui\//, "class-variance-authority", "clsx",
  "tailwind-merge", /^lucide-react/, "sonner"]

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    lib: { entry: "src/index.ts", formats: ["es"], fileName: () => "index.js" },
    rollupOptions: { external },
    sourcemap: true,
    emptyOutDir: true,
  },
})
