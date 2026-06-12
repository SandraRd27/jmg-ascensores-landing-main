import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Plain Vite + React SPA. The `@/*` alias is resolved from tsconfig.json
// by vite-tsconfig-paths.
export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
});
