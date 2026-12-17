import path from 'path';
import { createFixture } from 'fs-fixture';
import { vi } from 'vitest';
import type { LoadedTranslation, LanguageName } from '../types';
import { findMissingKeys, validate } from './index';

interface TestCase {
  loadedTranslation: LoadedTranslation;
  devLanguage: LanguageName;
  altLanguages: LanguageName[];
  valid: boolean;
  missingKeys: Record<LanguageName, string[]>;
}

const testCases: TestCase[] = [
  {
    loadedTranslation: {
      filePath: 'some-file.json',
      namespace: 'some-file',
      keys: ['key1', 'key2'],
      relativePath: 'some-file.json',
      languages: {
        en: {
          key1: { message: 'Hi', tags: ['greeting'] },
        },
        th: { key1: { message: 'Bye' } },
      },
      metadata: { tags: ['foo', 'bar'] },
    },
    devLanguage: 'en',
    altLanguages: ['th'],
    valid: true,
    missingKeys: {},
  },
  {
    loadedTranslation: {
      filePath: 'some-file.json',
      relativePath: 'some-file.json',
      namespace: 'some-file-2',
      keys: ['key1'],
      languages: {
        en: { key1: { message: 'Hi' } },
        th: {},
      },
      metadata: {},
    },
    devLanguage: 'en',
    altLanguages: ['th'],
    valid: false,
    missingKeys: {
      th: ['key1'],
    },
  },
];

test.each(testCases)(
  'validate',
  ({ loadedTranslation, devLanguage, altLanguages, valid, missingKeys }) => {
    const result = findMissingKeys(
      loadedTranslation,
      devLanguage,
      altLanguages,
    );

    expect(result[0]).toBe(valid);

    expect(result[1]).toMatchObject(missingKeys);
  },
);

describe('validate', () => {
  it('validates additionalRoots and detects missing keys in them', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});

    const fixture = await createFixture({
      'apps/web/src/App.vocab/translations.json': JSON.stringify({
        greeting: { message: 'Hello' },
      }),
      'apps/web/src/App.vocab/fr.translations.json': JSON.stringify({
        greeting: { message: 'Bonjour' },
      }),
      'packages/ui/src/Error.vocab/translations.json': JSON.stringify({
        heading: { message: 'Something went wrong' },
      }),
      'packages/ui/src/Error.vocab/fr.translations.json': JSON.stringify({}),
    });

    try {
      const valid = await validate({
        projectRoot: path.join(fixture.path, 'apps/web'),
        additionalRoots: ['../../packages/ui'],
        devLanguage: 'en',
        languages: [{ name: 'en' }, { name: 'fr' }],
      });

      expect(valid).toBe(false);
    } finally {
      await fixture.rm();
      vi.restoreAllMocks();
    }
  });

  it('skips node_modules when includeNodeModules is false while still validating additionalRoots', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});

    const fixture = await createFixture({
      'apps/web/src/App.vocab/translations.json': JSON.stringify({
        greeting: { message: 'Hello' },
      }),
      'apps/web/src/App.vocab/fr.translations.json': JSON.stringify({
        greeting: { message: 'Bonjour' },
      }),
      'apps/web/node_modules/some-dep/src/Dep.vocab/translations.json':
        JSON.stringify({
          missingInFr: { message: 'Dep message' },
        }),
      'packages/ui/src/Error.vocab/translations.json': JSON.stringify({
        heading: { message: 'Something went wrong' },
      }),
      'packages/ui/src/Error.vocab/fr.translations.json': JSON.stringify({
        heading: { message: 'Erreur' },
      }),
    });

    try {
      const config = {
        projectRoot: path.join(fixture.path, 'apps/web'),
        additionalRoots: ['../../packages/ui'],
        devLanguage: 'en',
        languages: [{ name: 'en' }, { name: 'fr' }],
      };

      expect(await validate(config)).toBe(false);
      expect(await validate(config, { includeNodeModules: false })).toBe(true);
    } finally {
      await fixture.rm();
      vi.restoreAllMocks();
    }
  });
});
