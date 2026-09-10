import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "::",
    port: 8080,
  },
  resolve: {
    // "@/..." pointe vers src/ : même alias que dans tsconfig.app.json.
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
