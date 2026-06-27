import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      "@glaze/core/components": resolve(__dirname, "src/glaze-compat/components/index.tsx"),
      "@glaze/core/hooks": resolve(__dirname, "src/glaze-compat/hooks/index.ts"),
      "@glaze/core/utils": resolve(__dirname, "src/glaze-compat/utils/index.ts"),
    },
  },
});
