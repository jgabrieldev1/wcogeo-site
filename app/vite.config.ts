import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// o site roda no GitHub Pages em /wcogeo-site/; o build vai para app/dist, e o npm run deploy
// copia o resultado para a raiz do repositório, de onde o Pages publica (branch main, pasta /)
export default defineConfig({
  base: "/wcogeo-site/",
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1300,
    rollupOptions: {
      input: {
        main: "index.html",
        globo: "globo/index.html",
      },
    },
  },
});
