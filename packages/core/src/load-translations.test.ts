import {
  getFallbackLanguageOrder,
  getLanguageHierarchy,
  loadAltLanguageFile,
  loadTranslation,
  mergeWithDevLanguageTranslation,
} from './load-translations';
import path from 'path';
import { createFixture } from 'fs-fixture';

describe('mergeWithDevLanguage', () => {
  const key = 'Hello';

  describe('when the translation has a message for a key in the dev translation', () => {
    it('should have a message from the translation', () => {
      const thTranslation = { Hello: { message: 'Hello in Thai' } };
      const devTranslation = { Hello: { message: 'Hello' } };

      const mergedTranslations = mergeWithDevLanguageTranslation({
        translation: thTranslation,
        devTranslation,
      });

      expect(mergedTranslations[key]).toEqual({ message: 'Hello in Thai' });
    });
  });

  describe('when the translation does not have a message for a key in the dev translation', () => {
    it('should not have a message for the given key', () => {
      const translation = {};
      const devTranslation = { Hello: { message: 'Hello' } };

      const mergedTranslations = mergeWithDevLanguageTranslation({
        translation,
        devTranslation,
      });

      expect(mergedTranslations[key]).toEqual(undefined);
    });
  });
});

describe('getLanguageHierarchy', () => {
  it('should return a correct language hierarchy', () => {
    expect(
      getLanguageHierarchy({
        languages: [
          { name: 'en' },
          { name: 'th', extends: 'en' },
          { name: 'th-TH', extends: 'th' },
          { name: 'en-AU', extends: 'en' },
        ],
      }),
    ).toEqual(
      new Map([
        ['en', []],
        ['th', ['en']],
        ['th-TH', ['th', 'en']],
        ['en-AU', ['en']],
      ]),
    );
  });
});

describe('getFallbackLanguageOrder', () => {
  const languages = [
    { name: 'fr' },
    { name: 'en' },
    { name: 'th', extends: 'en' },
    { name: 'th-TH', extends: 'th' },
  ];
  const languageName = 'th-TH';
  const devLanguage = 'fr';

  describe('fallbacks = none', () => {
    it('should return just the requested language', () => {
      const fallbacks = 'none';

      expect(
        getFallbackLanguageOrder({
          languages,
          languageName,
          devLanguage,
          fallbacks,
        }),
      ).toEqual(['th-TH']);
    });
  });

  describe('fallbacks = valid', () => {
    it('should return just the requested language', () => {
      const fallbacks = 'valid';

      expect(
        getFallbackLanguageOrder({
          languages,
          languageName,
          devLanguage,
          fallbacks,
        }),
      ).toEqual(['en', 'th', 'th-TH']);
    });
  });

  describe('fallbacks = all', () => {
    it('should return just the requested language', () => {
      const fallbacks = 'all';

      expect(
        getFallbackLanguageOrder({
          languages,
          languageName,
          devLanguage,
          fallbacks,
        }),
      ).toEqual(['fr', 'en', 'th', 'th-TH']);
    });
  });
});

describe('loadAltLanguageFile', () => {
  describe('when a language extends a language that also extends another language', () => {
    it('should resolve translation message correctly according to the fallback hierarchy', () => {
      const filePath = path.join(
        __dirname,
        'test-translations/translations.json',
      );
      const devTranslation = {
        Hello: { message: 'Hello in French' },
        Goodbye: {
          message: 'Goodbye in French',
        },
        Welcome: {
          message: 'Welcome in French',
        },
        'Good morning': {
          message: 'Good morning in French',
        },
      };

      const thTHTranslations = loadAltLanguageFile(
        {
          filePath,
          languageName: 'th-TH',
          devTranslation,
          fallbacks: 'all',
        },
        {
          devLanguage: 'fr',
          languages: [
            { name: 'fr' },
            { name: 'en' },
            { name: 'th', extends: 'en' },
            { name: 'th-TH', extends: 'th' },
          ],
        },
      );

      expect(thTHTranslations).toEqual({
        Hello: { message: 'Hello in Thai' },
        Goodbye: { message: 'Goodbye' },
        Welcome: { message: 'Welcome in Thai-TH' },
        'Good morning': { message: 'Good morning in French' },
      });
    });
  });
});

describe('loadTranslation', () => {
  describe('when a generated language config is provided', () => {
    it('should generate a language', () => {
      const generator = {
        transformElement: (element: string) => element.toUpperCase(),
        transformMessage: (message: string) => `[${message}]`,
      };
      const filePath = path.join(
        __dirname,
        'test-translations/translations.json',
      );
      const fallbacks = 'all';
      const userConfig = {
        devLanguage: 'fr',
        languages: [
          { name: 'fr' },
          { name: 'en' },
          { name: 'th', extends: 'en' },
          { name: 'th-TH', extends: 'th' },
        ],
        generatedLanguages: [
          { name: 'capital-english', extends: 'en', generator },
        ],
      };

      const translations = loadTranslation(
        {
          filePath,
          fallbacks,
        },
        userConfig,
      );

      expect(translations.languages['capital-english']).toMatchInlineSnapshot(`
        {
          "Good morning": {
            "message": "[GOOD MORNING IN FRENCH]",
          },
          "Goodbye": {
            "message": "[GOODBYE]",
          },
          "Hello": {
            "message": "[HELLO]",
          },
          "Welcome": {
            "message": "[WELCOME]",
          },
        }
      `);
    });
  });

  describe('tags', () => {
    const filePath = path.join(
      __dirname,
      'test-translations/translations.json',
    );

    const userConfig = {
      devLanguage: 'fr',
      languages: [{ name: 'fr' }, { name: 'en' }],
    };

    describe('when withTags is true', () => {
      it('should load translations with tags, ignoring tags in languages that are not the dev language', () => {
        const translations = loadTranslation(
          { filePath, fallbacks: 'all', withTags: true },
          userConfig,
        );

        expect(translations.metadata).toMatchInlineSnapshot(`
          {
            "tags": [
              "shared tag 1",
              "shared tag 2",
            ],
          }
        `);

        expect(translations.languages.fr).toMatchInlineSnapshot(`
          {
            "Good morning": {
              "message": "Good morning in French",
              "tags": [
                "tag 2",
                "tag 3",
              ],
            },
            "Goodbye": {
              "message": "Goodbye in French",
              "tags": undefined,
            },
            "Hello": {
              "message": "Hello in French",
              "tags": undefined,
            },
            "Welcome": {
              "message": "Welcome in French",
              "tags": [
                "tag 1",
                "tag 2",
              ],
            },
          }
        `);
        expect(translations.languages.en).toMatchInlineSnapshot(`
          {
            "Good morning": {
              "message": "Good morning in French",
            },
            "Goodbye": {
              "description": undefined,
              "message": "Goodbye",
            },
            "Hello": {
              "description": undefined,
              "message": "Hello",
            },
            "Welcome": {
              "description": undefined,
              "message": "Welcome",
            },
          }
        `);
      });
    });

    describe('when withTags is false', () => {
      it('should load translations without tags', () => {
        const translations = loadTranslation(
          { filePath, fallbacks: 'all', withTags: false },
          userConfig,
        );

        expect(translations.metadata).toMatchInlineSnapshot(`
          {
            "tags": undefined,
          }
        `);

        expect(translations.languages.fr).toMatchInlineSnapshot(`
          {
            "Good morning": {
              "message": "Good morning in French",
              "tags": undefined,
            },
            "Goodbye": {
              "message": "Goodbye in French",
              "tags": undefined,
            },
            "Hello": {
              "message": "Hello in French",
              "tags": undefined,
            },
            "Welcome": {
              "message": "Welcome in French",
              "tags": undefined,
            },
          }
        `);
        expect(translations.languages.en).toMatchInlineSnapshot(`
          {
            "Good morning": {
              "message": "Good morning in French",
              "tags": undefined,
            },
            "Goodbye": {
              "description": undefined,
              "message": "Goodbye",
            },
            "Hello": {
              "description": undefined,
              "message": "Hello",
            },
            "Welcome": {
              "description": undefined,
              "message": "Welcome",
            },
          }
        `);
      });
    });
  });
});

describe('invalid translation entries', () => {
  const userConfig = {
    devLanguage: 'en',
    languages: [{ name: 'en' }, { name: 'fr' }],
  };

  it('should skip null and string entries in the dev language file instead of throwing', async () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const fixture = await createFixture({
      'translations.json': JSON.stringify({
        Hello: { message: 'Hello' },
        Empty: null,
        Plain: 'Just a string',
      }),
    });

    try {
      const translations = loadTranslation(
        {
          filePath: path.join(fixture.path, 'translations.json'),
          fallbacks: 'none',
        },
        { ...userConfig, languages: [{ name: 'en' }] },
      );

      expect(translations.keys).toEqual(['Hello']);
      expect(consoleError).toHaveBeenCalledWith(
        expect.anything(),
        expect.stringContaining('Found empty translation "Empty"'),
      );
      expect(consoleError).toHaveBeenCalledWith(
        expect.anything(),
        expect.stringContaining('Found string for a translation "Plain"'),
      );
    } finally {
      await fixture.rm();
    }
  });

  it('should keep the valid entries of an alt language file that contains a null entry', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const fixture = await createFixture({
      'translations.json': JSON.stringify({
        Hello: { message: 'Hello' },
        Goodbye: { message: 'Goodbye' },
      }),
      'fr.translations.json': JSON.stringify({
        Hello: { message: 'Bonjour' },
        Goodbye: null,
      }),
    });

    try {
      const translations = loadTranslation(
        {
          filePath: path.join(fixture.path, 'translations.json'),
          fallbacks: 'none',
        },
        userConfig,
      );

      expect(translations.languages.fr).toEqual({
        Hello: { message: 'Bonjour', description: undefined },
      });
    } finally {
      await fixture.rm();
    }
  });
});
