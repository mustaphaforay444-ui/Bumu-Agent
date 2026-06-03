import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';

const base = process.env.VITE_BASE_PATH || '/';

export default {
  base,
  plugins: [react()],
  resolve: {
    alias: {
      'react-native': 'react-native-web',
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    include: ['react-native-web'],
  },
  build: {
    target: 'es2020',
  },
};
