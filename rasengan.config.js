import { defineConfig } from 'rasengan';
import { rasengan } from 'rasengan/plugin';

// _api/ routes (RFC-0008) require ssr: true with prerender disabled —
// that's the only build shape that produces dist/server/api-router.js.
// See proposals/RFC-0008-Api-Routes.md §9.
export default defineConfig(async () => {
  return {
    ssr: true,
    runtime: 'bun',
    vite: {
      plugins: [rasengan()],
      build: {
        // 'cloudflare:workers' is only resolvable inside an actual Workers
        // runtime — db.ts feature-detects it with a dynamic import so the
        // same build also runs locally (bun) and on Netlify/Vercel (node).
        // Left unresolved here, it passes through untouched.
        external: ['cloudflare:workers'],
      },
    },
  };
});
