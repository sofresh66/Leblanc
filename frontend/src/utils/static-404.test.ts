import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { STATIC_404_HTML, STATIC_DIRECTORIES, static404Plugin } from '../../vite-plugins/static-404';

const routes = JSON.parse(readFileSync(join(__dirname, '../../public/_routes.json'), 'utf8')) as { exclude: string[] };

describe('pages 404 des dossiers statiques (LBM-13)', () => {
  it('couvre chaque dossier exclu du middleware par _routes.json', () => {
    const excludedDirectories = routes.exclude
      .filter((path) => path.endsWith('/*'))
      .map((path) => path.slice(1, -2));
    expect([...STATIC_DIRECTORIES].sort()).toEqual(excludedDirectories.sort());
  });

  it('émet un 404.html non indexable dans chacun de ces dossiers', () => {
    const emitted: { fileName: string; source: string }[] = [];
    const plugin = static404Plugin();
    const hook = plugin.generateBundle as (this: unknown) => void;
    hook.call({ emitFile: (file: { fileName: string; source: string }) => emitted.push(file) });
    expect(emitted.map((file) => file.fileName)).toEqual(STATIC_DIRECTORIES.map((directory) => `${directory}/404.html`));
    expect(STATIC_404_HTML).toContain('<meta name="robots" content="noindex">');
  });
});
