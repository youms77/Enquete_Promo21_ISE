import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode, command }) => ({
  // En production (GitHub Pages), le site est servi depuis
  // https://youms77.github.io/Enquete_Promo21_ISE/ et non depuis la racine
  // du domaine : il faut donc préfixer tous les chemins des fichiers générés.
  // En dev, on garde la racine "/" pour ne rien changer au confort local.
  base: command === "build" ? "/Enquete_Promo21_ISE/" : "/",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
