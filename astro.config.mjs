// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: [
          '**/public/videos/**',
          '**/public/images/**',
          '**/*.mov',
          '**/*.MOV',
          '**/*.mp4',
          '**/*.MP4',
          '**/*.jpg',
          '**/*.JPG',
          '**/.astro/**',
          '**/.cloudflare/**',
          '**/dist/**',
        ],
      },
    },
  },
});