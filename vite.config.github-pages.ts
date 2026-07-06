import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      // Only expose non-sensitive env vars to client
      'import.meta.env.VITE_APP_ENV': JSON.stringify(mode),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      // Generate source maps for debugging
      sourcemap: true,
      // Minify for production
      minify: 'terser',
      terserOptions: {
        compress: { drop_console: true },
      },
    },
  };
});