import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/What_is_your_niuma_today/',
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
});
