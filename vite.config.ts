import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

function mpaCleanUrls(): Plugin {
  const rewriteToIndex = (
    url: string | undefined,
    bases: readonly string[],
  ): string | undefined => {
    if (!url) return undefined;
    const [rawPath, query] = url.split('?');
    if (!rawPath || rawPath === '/') return undefined;

    const cleanPath = rawPath.replace(/\/+$/, '');
    const lastSegment = cleanPath.slice(cleanPath.lastIndexOf('/') + 1);
    if (lastSegment.includes('.')) return undefined;

    for (const base of bases) {
      if (existsSync(join(base, cleanPath, 'index.html'))) {
        return `${cleanPath}/index.html${query ? `?${query}` : ''}`;
      }
    }
    return undefined;
  };

  return {
    name: 'mpa-clean-urls',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.method === 'GET' || req.method === 'HEAD') {
          const rewritten = rewriteToIndex(req.url, [
            rootDir,
            join(rootDir, 'public'),
          ]);
          if (rewritten) {
            req.url = rewritten;
          }
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.method === 'GET' || req.method === 'HEAD') {
          const rewritten = rewriteToIndex(req.url, [join(rootDir, 'dist')]);
          if (rewritten) {
            req.url = rewritten;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), mpaCleanUrls()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        alqalam: fileURLToPath(new URL('./alqalam/index.html', import.meta.url)),
      },
    },
  },
});
