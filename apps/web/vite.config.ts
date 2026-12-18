import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set by the GitHub Pages workflow ("/scrapbook/").
// Locally it falls back to "/".
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  define: {
    __BUILD_ID__: JSON.stringify(
      (process.env.GITHUB_SHA ?? 'local').slice(0, 7),
    ),
  },
});
