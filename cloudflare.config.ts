import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'thewolfgame',
    compatibilityDate: '2026-11-19',
    observability: { enabled: true },
    env: {
      DATABASE_URL: bindings.secret(),
      BETTER_AUTH_SECRET: bindings.secret(),
      PUZZLE_SECRET: bindings.secret(),
    },
  },
});
