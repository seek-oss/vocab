import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import type { UserConfig } from '@vocab/core';

import { transformVocabFileSync } from './transform-vocab-file';

async function createTempDir(prefix: string) {
  const dir = await mkdtemp(path.join(tmpdir(), prefix));

  return {
    path: dir,
    [Symbol.asyncDispose]: () => rm(dir, { recursive: true, force: true }),
  };
}

describe('transformVocabFileSync', () => {
  const baseConfig: UserConfig = {
    devLanguage: 'en',
    languages: [
      { name: 'en' },
      { name: 'fr' },
      { name: 'fr-FR', extends: 'fr' },
    ],
    generatedLanguages: [
      {
        name: 'pseudo',
        extends: 'en',
        generator: {
          transformMessage: (message) => `[${message}]`,
        },
      },
    ],
  };

  it('transforms an ESM vocab file into synchronous @vocab/core/runtime code using vocabConfig', async () => {
    await using tempDir = await createTempDir('vocab-vite-sync-');
    const vocabDir = path.join(tempDir.path, 'App.vocab');
    await mkdir(vocabDir, { recursive: true });
    await writeFile(
      path.join(vocabDir, 'translations.json'),
      JSON.stringify({ greeting: { message: 'Hello' } }),
    );
    await writeFile(
      path.join(vocabDir, 'fr.translations.json'),
      JSON.stringify({ greeting: { message: 'Bonjour' } }),
    );

    const indexFile = path.join(vocabDir, 'index.ts');
    const result = await transformVocabFileSync(
      'const translations = {}; export default translations;',
      indexFile,
      { ...baseConfig, projectRoot: tempDir.path },
    );

    expect(result).toBeDefined();
    expect(result).toContain("from '@vocab/core/runtime'");
    expect(result).toContain('export { translations as default }');
    expect(result).toContain(
      '"en": /*#__PURE__*/ createLanguage({"greeting":"Hello"})',
    );
    expect(result).toContain(
      '"fr": /*#__PURE__*/ createLanguage({"greeting":"Bonjour"})',
    );
    expect(result).toContain(
      '"fr-FR": /*#__PURE__*/ createLanguage({"greeting":"Bonjour"})',
    );
    expect(result).toContain(
      '"pseudo": /*#__PURE__*/ createLanguage({"greeting":"[Hello]"})',
    );
  });

  it('preserves CJS exports when transforming a CJS vocab file', async () => {
    await using tempDir = await createTempDir('vocab-vite-sync-');
    const vocabDir = path.join(tempDir.path, 'Widget.vocab');
    await mkdir(vocabDir, { recursive: true });
    await writeFile(
      path.join(vocabDir, 'translations.json'),
      JSON.stringify({ title: { message: 'Widget' } }),
    );

    const indexFile = path.join(vocabDir, 'index.cjs');
    const result = await transformVocabFileSync(
      'exports.default = {};',
      indexFile,
      {
        projectRoot: tempDir.path,
        devLanguage: 'en',
        languages: [{ name: 'en' }],
      },
    );

    expect(result).toBeDefined();
    expect(result).toContain("require('@vocab/core/runtime')");
    expect(result).toContain('exports.default = translations;');
    expect(result).not.toContain('__esModule');
    expect(result).toContain(
      '"en": /*#__PURE__*/ createLanguage({"title":"Widget"})',
    );
  });

  it('preserves __esModule and default export when transforming a transpiled CJS vocab file', async () => {
    await using tempDir = await createTempDir('vocab-vite-sync-');
    const vocabDir = path.join(tempDir.path, 'Widget.vocab');
    await mkdir(vocabDir, { recursive: true });
    await writeFile(
      path.join(vocabDir, 'translations.json'),
      JSON.stringify({ title: { message: 'Widget' } }),
    );

    const indexFile = path.join(vocabDir, 'index.cjs');
    const result = await transformVocabFileSync(
      `Object.defineProperty(exports, '__esModule', { value: true });\nexports.default = {};`,
      indexFile,
      {
        projectRoot: tempDir.path,
        devLanguage: 'en',
        languages: [{ name: 'en' }],
      },
    );

    expect(result).toBeDefined();
    expect(result).toContain("require('@vocab/core/runtime')");
    expect(result).toContain(
      "Object.defineProperty(exports, '__esModule', { value: true });",
    );
    expect(result).toContain('exports.default = translations;');
    expect(result).not.toContain('exports.__esModule = translations');
  });

  it('preserves module.exports when transforming a default-assigned CJS vocab file', async () => {
    await using tempDir = await createTempDir('vocab-vite-sync-');
    const vocabDir = path.join(tempDir.path, 'Widget.vocab');
    await mkdir(vocabDir, { recursive: true });
    await writeFile(
      path.join(vocabDir, 'translations.json'),
      JSON.stringify({ title: { message: 'Widget' } }),
    );

    const indexFile = path.join(vocabDir, 'index.cjs');
    const result = await transformVocabFileSync(
      'module.exports = {};',
      indexFile,
      {
        projectRoot: tempDir.path,
        devLanguage: 'en',
        languages: [{ name: 'en' }],
      },
    );

    expect(result).toBeDefined();
    expect(result).toContain("require('@vocab/core/runtime')");
    expect(result).toContain('module.exports = translations;');
    expect(result).not.toContain('exports.undefined');
  });

  it('returns undefined when translations.json does not exist', async () => {
    await using tempDir = await createTempDir('vocab-vite-sync-');
    const vocabDir = path.join(tempDir.path, 'Precompiled.vocab');
    await mkdir(vocabDir, { recursive: true });

    const indexFile = path.join(vocabDir, 'index.js');
    const result = await transformVocabFileSync(
      'export default {};',
      indexFile,
      { ...baseConfig, projectRoot: tempDir.path },
    );

    expect(result).toBeUndefined();
  });
});
