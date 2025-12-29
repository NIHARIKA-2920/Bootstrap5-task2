import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";

export default defineConfig({
  plugins: [
    handlebars({
      context: {
        brandName: "URBAN THREADS",
        tagline: "Wear Your Style",
        owner: "Your Name"
      }
    })
  ],
  build: {
    outDir: "dist"
  }
});
