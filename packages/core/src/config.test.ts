import path from 'path';
import { resolveConfig, resolveConfigSync, validateConfig } from './config';

describe('validateConfig', () => {
  const generator = {
    transformMessage: (message: string) => message,
    transformElement: (message: string) => message,
  };

  it('should allow a valid config', () => {
    const config = { devLanguage: 'en', languages: [{ name: 'en' }] };
    expect(() => validateConfig(config)).not.toThrow();
  });

  it('should throw an error on no config', () => {
    // @ts-expect-error For Science!!!
    expect(() => validateConfig({})).toThrow(
      expect.objectContaining({ code: 'InvalidStructure' }),
    );
  });

  it("should throw an error when the devLanguage isn't defined in languages", () => {
    expect(() =>
      validateConfig({ devLanguage: 'en', languages: [{ name: 'th' }] }),
    ).toThrow(expect.objectContaining({ code: 'InvalidDevLanguage' }));
  });

  it('should throw an error when a generated language name conflicts with a real language name', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        generatedLanguages: [{ name: 'en', generator }],
      }),
    ).toThrow(expect.objectContaining({ code: 'InvalidGeneratedLanguage' }));
  });

  it("should throw an error when a generated language extends a language that doesn't exist", () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        generatedLanguages: [{ name: 'pseudo', extends: 'fr', generator }],
      }),
    ).toThrow(expect.objectContaining({ code: 'InvalidExtends' }));
  });

  it('should throw an error when there are duplicate languages', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }, { name: 'en' }],
      }),
    ).toThrow(expect.objectContaining({ code: 'DuplicateLanguage' }));
  });

  it('should throw an error when there are duplicate generated languages', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        generatedLanguages: [
          { name: 'pseudo', generator },
          { name: 'pseudo', generator },
        ],
      }),
    ).toThrow(expect.objectContaining({ code: 'DuplicateGeneratedLanguage' }));
  });

  it('should throw an error when a language extends a missing language', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }, { name: 'en-US', extends: 'en-AU' }],
      }),
    ).toThrow(expect.objectContaining({ code: 'InvalidExtends' }));
  });

  it('should throw an error when a generated language extends a missing language', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        generatedLanguages: [{ name: 'pseudo', extends: 'en-US', generator }],
      }),
    ).toThrow(expect.objectContaining({ code: 'InvalidExtends' }));
  });

  it('should allow valid additionalRoots', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        additionalRoots: ['../packages/ui'],
      }),
    ).not.toThrow();
  });

  it('should throw an error when additionalRoots is not an array of strings', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        // @ts-expect-error Testing invalid runtime config
        additionalRoots: [123],
      }),
    ).toThrow(expect.objectContaining({ code: 'InvalidStructure' }));
  });

  it('should allow valid validate config', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        validate: { includeNodeModules: false },
      }),
    ).not.toThrow();
  });

  it('should throw an error when validate.includeNodeModules is not a boolean', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        // @ts-expect-error Testing invalid runtime config
        validate: { includeNodeModules: 'false' },
      }),
    ).toThrow(expect.objectContaining({ code: 'InvalidStructure' }));
  });

  it('should throw an error when validate contains unknown keys', () => {
    expect(() =>
      validateConfig({
        devLanguage: 'en',
        languages: [{ name: 'en' }],
        // @ts-expect-error Testing invalid runtime config
        validate: { unknownOption: true },
      }),
    ).toThrow(expect.objectContaining({ code: 'InvalidStructure' }));
  });
});

describe('resolveConfig', () => {
  const expected = { devLanguage: 'en', languages: [{ name: 'en' }] };

  describe.each(['esm-mjs', 'esm-js', 'cjs'])('%s fixture', (fixture) => {
    const originalCwd = process.cwd();

    beforeEach(() => {
      process.chdir(path.join(__dirname, '__fixtures__', fixture));
    });

    afterEach(() => {
      process.chdir(originalCwd);
    });

    it('discovers and loads the config', async () => {
      expect(await resolveConfig()).toMatchObject(expected);
      expect(resolveConfigSync()).toMatchObject(expected);
    });
  });

  it('loads an ESM config from an explicit path', async () => {
    const file = path.join(
      __dirname,
      '__fixtures__',
      'esm-mjs',
      'vocab.config.mjs',
    );

    expect(await resolveConfig(file)).toMatchObject(expected);
    expect(resolveConfigSync(file)).toMatchObject(expected);
  });
});
