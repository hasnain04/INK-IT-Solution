import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Local development config (VS Code / any terminal): `npm install` then `npm run dev`.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  preview: {
    port: 4173
  }
});