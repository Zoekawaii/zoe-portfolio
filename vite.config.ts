import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import { imagetools } from "vite-imagetools";

// https://vite.dev/config/
export default defineConfig({
  base: '/zoe-portfolio/',
  plugins: [vue(), tailwindcss(), imagetools()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
