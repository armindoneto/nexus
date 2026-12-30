import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import pacote from './package.json';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Versões exibidas em Informações do Sistema (vêm do package.json)
  define: { __VERSOES__: JSON.stringify({ app: pacote.version, ...pacote.modulos }) },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
