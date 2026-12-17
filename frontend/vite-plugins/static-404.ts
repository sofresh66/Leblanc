import type { Plugin } from 'vite';

// Dossiers de fichiers statiques exclus du middleware par public/_routes.json.
// Sans 404.html dans le dossier, Cloudflare Pages répond à une ressource
// absente par index.html en 200, avec le cache immuable de /assets/* (LBM-13).
// Un 404.html dans le dossier donne une vraie 404 en no-store, sans toucher au
// repli SPA des pages HTML.
export const STATIC_DIRECTORIES = ['assets', 'images', 'fonts', 'locales'] as const;

export const STATIC_404_HTML =
  '<!doctype html><html lang="fr"><head><meta charset="utf-8">'
  + '<meta name="robots" content="noindex"><title>404</title></head>'
  + '<body><p>Ressource introuvable.</p></body></html>\n';

export function static404Plugin(): Plugin {
  return {
    name: 'leblanc-static-404',
    apply: 'build',
    generateBundle() {
      for (const directory of STATIC_DIRECTORIES) {
        this.emitFile({ type: 'asset', fileName: `${directory}/404.html`, source: STATIC_404_HTML });
      }
    },
  };
}
