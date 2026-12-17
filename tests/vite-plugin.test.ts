import { exec as nodeExec } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

import type { Rollup } from 'vite';

import { vitePluginVocab, type VocabPluginOptions } from '../packages/vite/src';

type UserConfig = VocabPluginOptions['vocabConfig'];

const fixtureDir = resolve(import.meta.dirname, '../fixtures/vite');

const loadFixtureVite = async () => {
  const fixtureRequire = createRequire(resolve(fixtureDir, 'package.json'));
  // Use the fixture's own version of Vite rather than the one Vitest depends on
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  const vite: typeof import('vite') = await import(
    pathToFileURL(fixtureRequire.resolve('vite')).href
  );
  return { vite, fixtureRequire };
};

const buildFixture = async (
  entry: string,
  options: { ssr?: boolean; vocabConfig?: UserConfig; root?: string } = {},
) => {
  const { vite, fixtureRequire } = await loadFixtureVite();
  const vocabConfig =
    options.vocabConfig ?? fixtureRequire('./vocab.config.cjs');
  const root = options.root ?? fixtureDir;

  const result = await vite.build({
    root,
    configFile: false,
    logLevel: 'silent',
    plugins: [vitePluginVocab({ vocabConfig })],
    resolve: { conditions: ['@vocab-private/monorepo'] },
    ssr: options.ssr
      ? {
          resolve: { conditions: ['@vocab-private/monorepo'] },
        }
      : undefined,
    build: {
      write: false,
      ssr: options.ssr ? entry : undefined,
      rollupOptions: options.ssr
        ? { external: ['@vocab/core/runtime'] }
        : { input: resolve(root, entry) },
    },
  });

  const outputs = (Array.isArray(result) ? result : [result]).flatMap((item) =>
    'output' in item ? item.output : [],
  );

  return outputs.filter(
    (output): output is Rollup.OutputChunk => output.type === 'chunk',
  );
};

describe('vite plugin', () => {
  let tempDir: string | undefined;

  beforeAll(async () => {
    await promisify(nodeExec)('pnpm compile', { cwd: fixtureDir });
  }, 60_000);

  afterEach(async () => {
    if (tempDir) {
      await rm(tempDir, { recursive: true, force: true });
      tempDir = undefined;
    }
  });

  it('should not include tree-shaken translations in language chunks', async () => {
    const chunks = await buildFixture('src/tree-shaking/entry.ts');

    const languageChunks = chunks.filter((chunk) =>
      chunk.fileName.includes('-translations'),
    );
    expect(languageChunks.map((chunk) => chunk.name).sort()).toEqual([
      'en-translations',
      'fr-FR-translations',
      'fr-translations',
      'pseudo-translations',
    ]);

    const code = (name: string) =>
      languageChunks.find((chunk) => chunk.name === name)?.code;

    expect(code('en-translations')).toContain('USED_MESSAGE_EN');
    expect(code('fr-translations')).toContain('USED_MESSAGE_FR');
    expect(code('fr-FR-translations')).toContain('USED_MESSAGE_FR');

    for (const chunk of chunks) {
      expect(chunk.code).not.toContain('UNUSED_MESSAGE');
    }
  }, 60_000);

  it('should transform .vocab files in SSR builds using vocabConfig without emitting client preload chunks', async () => {
    tempDir = await mkdtemp(join(tmpdir(), 'vocab-vite-ssr-'));
    await mkdir(join(tempDir, 'src/App.vocab'), { recursive: true });
    await writeFile(
      join(tempDir, 'src/App.vocab/translations.json'),
      JSON.stringify({ greeting: { message: 'Hello' } }),
    );
    await writeFile(
      join(tempDir, 'src/App.vocab/fr.translations.json'),
      JSON.stringify({ greeting: { message: 'Bonjour' } }),
    );
    // Simulate a stale or differently-configured on-disk index.ts (e.g. a shared workspace package)
    await writeFile(
      join(tempDir, 'src/App.vocab/index.ts'),
      `export default { stale: 'STALE_ON_DISK_VALUE' };`,
    );
    await writeFile(
      join(tempDir, 'src/entry-server.ts'),
      `import translations from './App.vocab';\nexport default translations;\n`,
    );

    const ssrVocabConfig: UserConfig = {
      projectRoot: tempDir,
      devLanguage: 'en',
      languages: [
        { name: 'en' },
        { name: 'fr' },
        { name: 'fr-CA', extends: 'fr' },
      ],
      generatedLanguages: [
        {
          name: 'pseudo',
          extends: 'en',
          generator: {
            transformMessage: (message) => `~${message}~`,
          },
        },
      ],
    };

    const chunks = await buildFixture(join(tempDir, 'src/entry-server.ts'), {
      ssr: true,
      root: tempDir,
      vocabConfig: ssrVocabConfig,
    });

    expect(
      chunks.filter((chunk) => chunk.fileName.includes('-translations')),
    ).toEqual([]);
    expect(chunks).toHaveLength(1);
    expect(chunks[0].code).toContain('@vocab/core/runtime');
    expect(chunks[0].code).not.toContain('STALE_ON_DISK_VALUE');
    expect(chunks[0].code).toContain('Hello');
    expect(chunks[0].code).toContain('Bonjour');
    expect(chunks[0].code).toContain('fr-CA');
    expect(chunks[0].code).toContain('~Hello~');
  }, 60_000);

  it('should leave precompiled .vocab files untouched in SSR builds when translations.json is absent', async () => {
    tempDir = await mkdtemp(join(tmpdir(), 'vocab-vite-ssr-fallback-'));
    await mkdir(join(tempDir, 'src/Precompiled.vocab'), { recursive: true });
    await writeFile(
      join(tempDir, 'src/Precompiled.vocab/index.js'),
      `export default { precompiled: 'PRECOMPILED_FALLBACK_VALUE' };`,
    );
    await writeFile(
      join(tempDir, 'src/entry-server.ts'),
      `import translations from './Precompiled.vocab';\nexport default translations;\n`,
    );

    const chunks = await buildFixture(join(tempDir, 'src/entry-server.ts'), {
      ssr: true,
      root: tempDir,
      vocabConfig: {
        projectRoot: tempDir,
        devLanguage: 'en',
        languages: [{ name: 'en' }],
      },
    });

    expect(chunks).toHaveLength(1);
    expect(chunks[0].code).toContain('PRECOMPILED_FALLBACK_VALUE');
  }, 60_000);

  it('should transform CJS .vocab files in SSR builds when translations.json is present', async () => {
    tempDir = await mkdtemp(join(tmpdir(), 'vocab-vite-ssr-cjs-'));
    await mkdir(join(tempDir, 'src/CjsPkg.vocab'), { recursive: true });
    await writeFile(
      join(tempDir, 'src/CjsPkg.vocab/translations.json'),
      JSON.stringify({ label: { message: 'From CJS JSON' } }),
    );
    await writeFile(
      join(tempDir, 'src/CjsPkg.vocab/index.cjs'),
      `exports.default = { stale: 'STALE_CJS_VALUE' };`,
    );
    await writeFile(
      join(tempDir, 'src/entry-server.ts'),
      `import translations from './CjsPkg.vocab/index.cjs';\nexport default translations;\n`,
    );

    const chunks = await buildFixture(join(tempDir, 'src/entry-server.ts'), {
      ssr: true,
      root: tempDir,
      vocabConfig: {
        projectRoot: tempDir,
        devLanguage: 'en',
        languages: [{ name: 'en' }],
      },
    });

    expect(chunks).toHaveLength(1);
    expect(chunks[0].code).toContain('From CJS JSON');
    expect(chunks[0].code).not.toContain('STALE_CJS_VALUE');
  }, 60_000);

  it('should transform both client and SSR environments in a single Vite builder pass', async () => {
    tempDir = await mkdtemp(join(tmpdir(), 'vocab-vite-builder-'));
    await mkdir(join(tempDir, 'src/Shared.vocab'), { recursive: true });
    await writeFile(
      join(tempDir, 'src/Shared.vocab/translations.json'),
      JSON.stringify({ greeting: { message: 'Hello' } }),
    );
    await writeFile(
      join(tempDir, 'src/Shared.vocab/fr.translations.json'),
      JSON.stringify({ greeting: { message: 'Bonjour' } }),
    );
    await writeFile(
      join(tempDir, 'src/Shared.vocab/index.ts'),
      `export default { stale: 'STALE_VALUE' };`,
    );
    await writeFile(
      join(tempDir, 'src/entry-client.ts'),
      `import translations from './Shared.vocab';\nexport const messages = translations.getLoadedMessages('en');\n`,
    );
    await writeFile(
      join(tempDir, 'src/entry-server.ts'),
      `import translations from './Shared.vocab';\nexport default translations;\n`,
    );

    const vocabConfig: UserConfig = {
      projectRoot: tempDir,
      devLanguage: 'en',
      languages: [{ name: 'en' }, { name: 'fr' }],
    };

    const { vite } = await loadFixtureVite();
    const builder = await vite.createBuilder({
      root: tempDir,
      configFile: false,
      logLevel: 'silent',
      plugins: [vitePluginVocab({ vocabConfig })],
      resolve: {
        conditions: ['@vocab-private/monorepo'],
        alias: {
          '@vocab/vite/runtime': resolve(
            import.meta.dirname,
            '../packages/vite/src/runtime.ts',
          ),
        },
      },
      environments: {
        client: {
          build: {
            write: false,
            rollupOptions: {
              input: join(tempDir, 'src/entry-client.ts'),
            },
          },
        },
        ssr: {
          build: {
            write: false,
            rollupOptions: {
              input: join(tempDir, 'src/entry-server.ts'),
              external: ['@vocab/core/runtime'],
            },
          },
        },
      },
    });

    const getChunks = (
      result: Awaited<ReturnType<typeof builder.build>>,
    ): Rollup.OutputChunk[] =>
      (Array.isArray(result) ? result : [result])
        .flatMap((item) => ('output' in item ? item.output : []))
        .filter(
          (output): output is Rollup.OutputChunk => output.type === 'chunk',
        );

    const clientChunks = getChunks(
      await builder.build(builder.environments.client),
    );
    const ssrChunks = getChunks(await builder.build(builder.environments.ssr));

    const clientLanguageChunks = clientChunks.filter((chunk) =>
      chunk.fileName.includes('-translations'),
    );
    expect(clientLanguageChunks.map((chunk) => chunk.name).sort()).toEqual([
      'en-translations',
      'fr-translations',
    ]);
    expect(
      clientLanguageChunks.find((chunk) => chunk.name === 'fr-translations')
        ?.code,
    ).toContain('Bonjour');

    expect(
      ssrChunks.filter((chunk) => chunk.fileName.includes('-translations')),
    ).toEqual([]);
    expect(ssrChunks).toHaveLength(1);
    expect(ssrChunks[0].code).toContain('@vocab/core/runtime');
    expect(ssrChunks[0].code).toContain('Bonjour');
    expect(ssrChunks[0].code).not.toContain('STALE_VALUE');
  }, 60_000);
});
