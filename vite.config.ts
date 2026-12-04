import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// relative base so the built deck also works from a sub-folder or static host
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: { port: 4173 },
  preview: { port: 4173 },
});
