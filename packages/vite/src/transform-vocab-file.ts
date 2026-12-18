import { existsSync } from 'node:fs';
import {
  getDevLanguageFileFromTsFile,
  type LoadedTranslation,
  loadTranslation,
  type TranslationMessagesByKey,
  type UserConfig,
} from '@vocab/core';

import * as esModuleLexer from 'es-module-lexer';
import * as cjsModuleLexer from 'cjs-module-lexer';

import type { MessagesByModuleId } from './render-preload-module';
import { getRegistryModuleId } from './registry-module-id';

import { trace as _trace } from './logger';

const trace = _trace.extend('transform');

function findExportNames(source: string, mode: 'cjs'): string[];
function findExportNames(
  source: string,
  mode: 'esm',
): esModuleLexer.ExportSpecifier[];
function findExportNames(source: string, mode: 'cjs' | 'esm') {
  if (mode === 'esm') {
    const [, exports] = esModuleLexer.parse(source);
    return exports;
  }
  const { exports } = cjsModuleLexer.parse(source);
  return exports;
}

const wrapExports = async (
  code: string,
  id: string,
  runtimeModule: string,
  translations: string,
  cjsImportStyle: 'import' | 'require' = 'import',
) => {
  await esModuleLexer.init;
  const esmExports = findExportNames(code, 'esm');
  if (esmExports.length > 0) {
    const exportName = esmExports[0];
    trace(`Found ESM export '${exportName.n}' in ${id}`);

    return /* ts */ `
      import { createLanguage, createTranslationFile } from '${runtimeModule}';
      ${translations}
      export { translations as ${exportName.n} };
    `;
  }

  // init needs to be called and waited upon
  await cjsModuleLexer.init();

  const cjsExports = findExportNames(code, 'cjs');
  const hasEsModuleFlag = cjsExports.includes('__esModule');
  const exportName = cjsExports.find((name) => name !== '__esModule');
  trace(`Found CJS export '${exportName ?? 'module.exports'}' in ${id}`);

  const runtimeImport =
    cjsImportStyle === 'require'
      ? `const { createLanguage, createTranslationFile } = require('${runtimeModule}');`
      : `import { createLanguage, createTranslationFile } from '${runtimeModule}';`;

  const exportStatement = exportName
    ? `${hasEsModuleFlag ? `Object.defineProperty(exports, '__esModule', { value: true });\n    ` : ''}exports.${exportName} = translations;`
    : 'module.exports = translations;';

  return /* ts */ `
    ${runtimeImport}
    ${translations}
    ${exportStatement}
  `;
};

export const transformVocabFile = async (
  code: string,
  id: string,
  config: UserConfig,
  projectRoot: string,
  messagesByLang: Map<string, MessagesByModuleId>,
  getPreloadReference: (lang: string) => string,
) => {
  trace('Transforming vocab file', id);

  const devJsonFilePath = getDevLanguageFileFromTsFile(id);

  const loadedTranslation = loadTranslation(
    { filePath: devJsonFilePath, fallbacks: 'all' },
    config,
  );

  const renderLanguageLoader = renderLanguageLoaderAsync(
    loadedTranslation,
    devJsonFilePath,
    projectRoot,
    messagesByLang,
    getPreloadReference,
  );

  const translations = /* ts */ `
    const translations = /*#__PURE__*/ createTranslationFile({
      ${Object.keys(loadedTranslation.languages)
        .map((lang) => `${JSON.stringify(lang)}: ${renderLanguageLoader(lang)}`)
        .join(',\n')}
      });
  `;

  const result = await wrapExports(
    code,
    id,
    '@vocab/vite/runtime',
    translations,
  );
  trace('Created translation file', result);

  return result;
};

export const transformVocabFileSync = async (
  code: string,
  id: string,
  config: UserConfig,
): Promise<string | undefined> => {
  const devJsonFilePath = getDevLanguageFileFromTsFile(id);

  if (!existsSync(devJsonFilePath)) {
    trace(
      `No translation JSON found at ${devJsonFilePath}, skipping SSR transform for ${id}`,
    );
    return undefined;
  }

  trace('Transforming vocab file for SSR', id);

  const loadedTranslation = loadTranslation(
    { filePath: devJsonFilePath, fallbacks: 'all' },
    config,
  );

  const translations = /* ts */ `
    const translations = /*#__PURE__*/ createTranslationFile({
      ${Object.keys(loadedTranslation.languages)
        .map(
          (lang) =>
            `${JSON.stringify(lang)}: /*#__PURE__*/ createLanguage(${JSON.stringify(
              getMessages(lang, loadedTranslation),
            )})`,
        )
        .join(',\n')}
      });
  `;

  const result = await wrapExports(
    code,
    id,
    '@vocab/core/runtime',
    translations,
    'require',
  );
  trace('Created SSR translation file', result);

  return result;
};

const renderLanguageLoaderAsync =
  (
    loadedTranslation: LoadedTranslation,
    devTranslationFilePath: string,
    projectRoot: string,
    messagesByLang: Map<string, MessagesByModuleId>,
    getPreloadReference: (language: string) => string,
  ) =>
  (language: string) => {
    const moduleId = getRegistryModuleId(
      language,
      devTranslationFilePath,
      projectRoot,
    );

    let messagesByModuleId = messagesByLang.get(language);
    if (!messagesByModuleId) {
      messagesByModuleId = new Map();
      messagesByLang.set(language, messagesByModuleId);
    }
    messagesByModuleId.set(moduleId, getMessages(language, loadedTranslation));

    return /* ts */ `/*#__PURE__*/ createLanguage(${JSON.stringify(moduleId)}, () => import(
      /* @vite-ignore */
      import.meta.ROLLUP_FILE_URL_${getPreloadReference(language)}
    ))`.trim();
  };

const getMessages = (
  lang: string,
  loadedTranslation: LoadedTranslation,
): TranslationMessagesByKey => {
  const languageTranslations = loadedTranslation.languages[lang] ?? {};

  const messages: TranslationMessagesByKey = {};

  for (const key of loadedTranslation.keys) {
    messages[key] = languageTranslations[key].message;
  }

  return messages;
};
