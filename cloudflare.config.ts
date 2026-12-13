import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'thewolfgame',
    compatibilityDate: '2026-12-10',
    observability: { enabled: true },
  },
});
