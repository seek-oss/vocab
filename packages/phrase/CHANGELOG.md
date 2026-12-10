# @vocab/phrase

## 2.2.6

### Patch Changes

- [#450](https://github.com/seek-oss/vocab/pull/450) [`9861cdb`](https://github.com/seek-oss/vocab/commit/9861cdbd70fa78560fa6c0768ae6dd8069c2662a) Thanks [@askoufis](https://github.com/askoufis)! - Replace `debug` dependency with `obug`
- Updated dependencies [[`9861cdb`](https://github.com/seek-oss/vocab/commit/9861cdbd70fa78560fa6c0768ae6dd8069c2662a)]:
  - @vocab/core@1.9.1

## 2.2.5

### Patch Changes

- Updated dependencies [[`44f5f52`](https://github.com/seek-oss/vocab/commit/44f5f52339c39fbf6b92cf23d80e3209ca9ac0fe), [`44f5f52`](https://github.com/seek-oss/vocab/commit/44f5f52339c39fbf6b92cf23d80e3209ca9ac0fe)]:
  - @vocab/core@1.9.0

## 2.2.4

### Patch Changes

- [#433](https://github.com/seek-oss/vocab/pull/433) [`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d) Thanks [@SpiralLogic](https://github.com/SpiralLogic)! - Require Node.js `^20.19.0 || >=22.12.0` to load ESM-only FormatJS from CommonJS.

  This is not a breaking change. These packages already depended on recent Node.js versions in practice; `engines` now states that requirement.

  Running Vocab on AWS Lambda is a corner case that this change doesn't specifically account for. If you run Vocab on AWS Lambda, you may need to re-enable the `--experimental-require-module` flag, as [it is disabled by default](https://aws.amazon.com/blogs/compute/node-js-24-runtime-now-available-in-aws-lambda/#:~:text=lambda%20allows%20you%20to%20re-enable%20these%20features%20by%20adding%20the%20--experimental-require-module%20flag) at the time of writing.

- Updated dependencies [[`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d), [`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d)]:
  - @vocab/core@1.8.3

## 2.2.3

### Patch Changes

- Updated dependencies [[`4bac576`](https://github.com/seek-oss/vocab/commit/4bac5767a8b270128f6c097b0e8db97c238cbd81)]:
  - @vocab/core@1.8.2

## 2.2.2

### Patch Changes

- Updated dependencies [[`e786061`](https://github.com/seek-oss/vocab/commit/e7860617b39bd395ae8be0daf7b2ca308f25f600)]:
  - @vocab/core@1.8.1

## 2.2.1

### Patch Changes

- Updated dependencies [[`9aca117`](https://github.com/seek-oss/vocab/commit/9aca1177577eb638a6fa893d24de5929003ba24c), [`73a37c3`](https://github.com/seek-oss/vocab/commit/73a37c3a0ebe72de160621fac6a6573531e8ac37)]:
  - @vocab/core@1.8.0

## 2.2.0

### Minor Changes

- [#379](https://github.com/seek-oss/vocab/pull/379) [`f95fd2a`](https://github.com/seek-oss/vocab/commit/f95fd2ae44c7add493e86929c918acb9d8d81788) Thanks [@jahredhope](https://github.com/jahredhope)! - Add auto-translate feature for push command

  Adds a new `--auto-translate` flag to the `vocab push` command that enables automatic translation for missing translations in the Phrase platform. When enabled, this flag instructs Phrase to automatically translate any missing keys using machine translation.

## 2.1.10

### Patch Changes

- Updated dependencies [[`f4ad654`](https://github.com/seek-oss/vocab/commit/f4ad654d926d3a7cdf6a477bc609a804ac4bb37c)]:
  - @vocab/core@1.7.6

## 2.1.9

### Patch Changes

- Updated dependencies [[`5f5bdb5`](https://github.com/seek-oss/vocab/commit/5f5bdb5e323c0121491d923dcaae961c5ac3fe81)]:
  - @vocab/core@1.7.5

## 2.1.8

### Patch Changes

- Updated dependencies [[`710649f`](https://github.com/seek-oss/vocab/commit/710649fae726227701f51410d6050fd0c17d6e3f)]:
  - @vocab/core@1.7.4

## 2.1.7

### Patch Changes

- Updated dependencies [[`478c86e`](https://github.com/seek-oss/vocab/commit/478c86eedc99e461540f9b7fdfcabc6da27099c7), [`478c86e`](https://github.com/seek-oss/vocab/commit/478c86eedc99e461540f9b7fdfcabc6da27099c7)]:
  - @vocab/core@1.7.3

## 2.1.6

### Patch Changes

- Updated dependencies [[`6be1c6b`](https://github.com/seek-oss/vocab/commit/6be1c6b027a8f9471c1c9858c18d2750c2f33427)]:
  - @vocab/core@1.7.2

## 2.1.5

### Patch Changes

- Updated dependencies [[`e9d389b`](https://github.com/seek-oss/vocab/commit/e9d389b99aa8c6a93ad7464d5e6ea65e42851825)]:
  - @vocab/core@1.7.1

## 2.1.4

### Patch Changes

- Updated dependencies [[`a5e9d25`](https://github.com/seek-oss/vocab/commit/a5e9d256be271a47457213cb4eee5499af629116), [`a5e9d25`](https://github.com/seek-oss/vocab/commit/a5e9d256be271a47457213cb4eee5499af629116)]:
  - @vocab/core@1.7.0

## 2.1.3

### Patch Changes

- Updated dependencies [[`265326e`](https://github.com/seek-oss/vocab/commit/265326e88d3b7348ac68b30579c13e5163624960)]:
  - @vocab/core@1.6.6

## 2.1.2

### Patch Changes

- [#330](https://github.com/seek-oss/vocab/pull/330) [`f3a6e58`](https://github.com/seek-oss/vocab/commit/f3a6e58d06c2def3f6ca4fd613b6b671a43a9d69) Thanks [@askoufis](https://github.com/askoufis)! - Publish correct hybrid CJS/ESM bundles

  This package now correctly configures and bundles CJS and ESM code. No API changes have been made.

- Updated dependencies [[`3e123e4`](https://github.com/seek-oss/vocab/commit/3e123e4ba337356b205981294f1cbbf9e4943b6a), [`f3a6e58`](https://github.com/seek-oss/vocab/commit/f3a6e58d06c2def3f6ca4fd613b6b671a43a9d69)]:
  - @vocab/core@1.6.5

## 2.1.1

### Patch Changes

- Updated dependencies [[`5444b6a`](https://github.com/seek-oss/vocab/commit/5444b6ae5c344033672d9ae20d72c3e32c1fc70d)]:
  - @vocab/core@1.6.4

## 2.1.0

### Minor Changes

- [#282](https://github.com/seek-oss/vocab/pull/282) [`b54de90`](https://github.com/seek-oss/vocab/commit/b54de902299d64e8e450669203a61b5116e8fcb2) Thanks [@DanDroryAu](https://github.com/DanDroryAu)! - Added a new `ignore` option to the `@vocab/phrase` `push` function.

## 2.0.2

### Patch Changes

- [#272](https://github.com/seek-oss/vocab/pull/272) [`dad4649`](https://github.com/seek-oss/vocab/commit/dad4649d2898c3ba7277598af343aac0581f7ccc) Thanks [@adenj](https://github.com/adenj)! - Fix translation issue caused by mismatched Phrase locale identifiers.

  Previous behaviour meant that translations were pushed using the locale name in Phrase, but Vocab was retrieving translations by locale code. Phrase locale codes and locale names are not always aligned. This would lead to Vocab searching for translations by code rather than name, often resulting in missing translations.

  Vocab now consistently pushes and pulls translations using Phrase’s locale name, regardless of the locale code set in Phrase.

- Updated dependencies [[`2e21978`](https://github.com/seek-oss/vocab/commit/2e21978b30b04826f22f3631e9a7adef3be09dc2)]:
  - @vocab/core@1.6.3

## 2.0.1

### Patch Changes

- [#255](https://github.com/seek-oss/vocab/pull/255) [`f0b80de`](https://github.com/seek-oss/vocab/commit/f0b80de146d1a4c565bda0302ef53b0e07657559) Thanks [@jahredhope](https://github.com/jahredhope)! - Update user-agent when calling Phrase to reference Vocab repository

- [#254](https://github.com/seek-oss/vocab/pull/254) [`17cc753`](https://github.com/seek-oss/vocab/commit/17cc7536d148030607cd047314388571a08c9810) Thanks [@jahredhope](https://github.com/jahredhope)! - Fix forbidden errors when pushing translations

  Migrate from `form-data` npm package to the native [Node FormData class](https://nodejs.org/api/globals.html#class-formdata) to ensure compatibility with the earlier move to native Fetch.

  Mixing the two was causing some consumers to receive 503 Forbidden errors when pushing translations to Phrase.

## 2.0.0

### Major Changes

- [#236](https://github.com/seek-oss/vocab/pull/236) [`3f5ffe1`](https://github.com/seek-oss/vocab/commit/3f5ffe1a73fdcdf7f47ceb7423ab241fc46a91c7) Thanks [@askoufis](https://github.com/askoufis)! - Drop support for Node.js <18

### Patch Changes

- [#236](https://github.com/seek-oss/vocab/pull/236) [`3f5ffe1`](https://github.com/seek-oss/vocab/commit/3f5ffe1a73fdcdf7f47ceb7423ab241fc46a91c7) Thanks [@askoufis](https://github.com/askoufis)! - Update dependencies

## 1.3.3

### Patch Changes

- [#211](https://github.com/seek-oss/vocab/pull/211) [`1c1702d`](https://github.com/seek-oss/vocab/commit/1c1702d1b62804a91b53b12a8ac1d7a77dc74743) Thanks [@renovate](https://github.com/apps/renovate)! - Replace `chalk` with `picocolors`

- Updated dependencies [[`1c1702d`](https://github.com/seek-oss/vocab/commit/1c1702d1b62804a91b53b12a8ac1d7a77dc74743)]:
  - @vocab/core@1.6.2

## 1.3.2

### Patch Changes

- Updated dependencies [[`79a1c13`](https://github.com/seek-oss/vocab/commit/79a1c13a95c3f7b985c0ed551a79fcbc7072ff95), [`79a1c13`](https://github.com/seek-oss/vocab/commit/79a1c13a95c3f7b985c0ed551a79fcbc7072ff95)]:
  - @vocab/core@1.6.1

## 1.3.1

### Patch Changes

- Updated dependencies [[`8228608`](https://github.com/seek-oss/vocab/commit/8228608a1c8bd2f1de0ac65401cad447b30fc0a8)]:
  - @vocab/core@1.6.0

## 1.3.0

### Minor Changes

- [`161d698`](https://github.com/seek-oss/vocab/commit/161d698f7fd198f594a765104f02261d2e45f007) [#170](https://github.com/seek-oss/vocab/pull/170) Thanks [@jasoncheng-jora](https://github.com/jasoncheng-jora)! - `vocab push` and `vocab pull` can support global keys mapping. When you want certain translations to use a specific/custom key in Phrase, add the `globalKey` to the structure.

  **EXAMPLE USAGE**:

  ```jsonc
  // translations.json
  {
    "Hello": {
      "message": "Hello",
      "globalKey": "hello"
    },
    "Goodbye": {
      "message": "Goodbye",
      "globalKey": "app.goodbye.label"
    }
  }
  ```

  In the above example,
  - `vocab push` will push the `hello` and `app.goodbye.label` keys to Phrase.
  - `vocab pull` will pull translations from Phrase and map them to the `hello` and `app.goodbye.label` keys.

- [`161d698`](https://github.com/seek-oss/vocab/commit/161d698f7fd198f594a765104f02261d2e45f007) [#170](https://github.com/seek-oss/vocab/pull/170) Thanks [@jasoncheng-jora](https://github.com/jasoncheng-jora)! - Add an optional `errorOnNoGlobalKeyTranslation` flag to `pull` function. If set to `true`, it will error if a translation is missing in Phrase for a translation with a global key.

  **EXAMPLE USAGE**:

  ```js
  import { pull } from '@vocab/phrase';

  const vocabConfig = {
    devLanguage: 'en',
    language: ['en', 'fr']
  };

  await pull(
    {
      branch: 'myBranch',
      errorOnNoGlobalKeyTranslation: true
    },
    vocabConfig
  );
  ```

### Patch Changes

- Updated dependencies [[`161d698`](https://github.com/seek-oss/vocab/commit/161d698f7fd198f594a765104f02261d2e45f007)]:
  - @vocab/core@1.5.0

## 1.2.8

### Patch Changes

- Updated dependencies [[`09b7179`](https://github.com/seek-oss/vocab/commit/09b7179f77311886e4c0e53ca85d2e260f51dd30)]:
  - @vocab/core@1.4.0

## 1.2.7

### Patch Changes

- [`45cd995`](https://github.com/seek-oss/vocab/commit/45cd995034d80dda5b32310823cc139b01af36e7) [#152](https://github.com/seek-oss/vocab/pull/152) Thanks [@askoufis](https://github.com/askoufis)! - Upload translations in a separate file per language

  Fixes a regression introduced when [support for Phrase tags was added][phrase tags pr].
  Part of adding support for tags involved swapping to uploading translations in a CSV file instead of a JSON file.
  This had the unintended (and undocumented) side-effect of creating missing languages in the target Phrase project.
  This is unnecessary in the case where the language doesn't actually have any translations and/or derives its translations from a parent language.
  Only languages that actually have translations (i.e. they have messages defined in a `translations.json` file) will be created in the target Phrase project.

  [phrase tags pr]: https://github.com/seek-oss/vocab/pull/101

## 1.2.6

### Patch Changes

- [`c0459e0`](https://github.com/seek-oss/vocab/commit/c0459e0f34f36f7d96f6cd3e2ed93b1f3f8a0756) [#149](https://github.com/seek-oss/vocab/pull/149) Thanks [@askoufis](https://github.com/askoufis)! - Update descriptions when pushing translations

## 1.2.5

### Patch Changes

- Updated dependencies [[`4e3c2f9`](https://github.com/seek-oss/vocab/commit/4e3c2f96111ba3f85fa9f5277934a9b43e6fd639)]:
  - @vocab/core@1.3.1

## 1.2.4

### Patch Changes

- Updated dependencies [[`16853dd`](https://github.com/seek-oss/vocab/commit/16853dd68f62c66013fea287cc0dbeafaec46351), [`5822b5e`](https://github.com/seek-oss/vocab/commit/5822b5e820ab7bf29d283c1d1c0925eacb783c46), [`ca27748`](https://github.com/seek-oss/vocab/commit/ca27748e044fde10617e8bf4358480706583c1ef)]:
  - @vocab/core@1.3.0

## 1.2.3

### Patch Changes

- Updated dependencies [[`ec98685`](https://github.com/seek-oss/vocab/commit/ec98685f9bc0f609a750137ca8a2793552dfabed), [`ec98685`](https://github.com/seek-oss/vocab/commit/ec98685f9bc0f609a750137ca8a2793552dfabed)]:
  - @vocab/core@1.2.5

## 1.2.2

### Patch Changes

- Updated dependencies [[`a4944b0`](https://github.com/seek-oss/vocab/commit/a4944b062fc23296116f73c1c37fdd4f4be07ef6)]:
  - @vocab/core@1.2.4

## 1.2.1

### Patch Changes

- [`b39462c`](https://github.com/seek-oss/vocab/commit/b39462c6782948de8620f365440fffa91ddb3eec) [#124](https://github.com/seek-oss/vocab/pull/124) Thanks [@jahredhope](https://github.com/jahredhope)! - Display the remaining seconds in the rate limit relative to now.

## 1.2.0

### Minor Changes

- [`30d643d`](https://github.com/seek-oss/vocab/commit/30d643d4f1e7034a862b10c9764fa9bb31251b80) [#101](https://github.com/seek-oss/vocab/pull/101) Thanks [@askoufis](https://github.com/askoufis)! - Support uploading tags to Phrase

  Tags can be added to an individual key via the `tags` property:

  ```jsonc
  // translations.json
  {
    "Hello": {
      "message": "Hello",
      "tags": ["greeting", "home_page"]
    },
    "Goodbye": {
      "message": "Goodbye",
      "tags": ["home_page"]
    }
  }
  ```

  Tags can also be added under a top-level `_meta` field. This will result in the tags applying to all
  translation keys specified in the file:

  ```jsonc
  // translations.json
  {
    "_meta": {
      "tags": ["home_page"]
    },
    "Hello": {
      "message": "Hello",
      "tags": ["greeting"]
    },
    "Goodbye": {
      "message": "Goodbye"
    }
  }
  ```

  In the above example, both the `Hello` and `Goodbye` keys would have the `home_page` tag attached to
  them, but only the `Hello` key would have the `usage_greeting` tag attached to it.

  **NOTE**: Only tags specified on keys in your [`devLanguage`][configuration] will be uploaded. Tags on keys in other
  languages will be ignored.

  [tags]: https://support.phrase.com/hc/en-us/articles/5822598372252-Tags-Strings-
  [configuration]: https://github.com/seek-oss/vocab#configuration

### Patch Changes

- [`fc74024`](https://github.com/seek-oss/vocab/commit/fc74024a375b442f77d0e32aeb4a188a0315a52f) [#99](https://github.com/seek-oss/vocab/pull/99) Thanks [@askoufis](https://github.com/askoufis)! - Exclude source files from package build

- Updated dependencies [[`30d643d`](https://github.com/seek-oss/vocab/commit/30d643d4f1e7034a862b10c9764fa9bb31251b80), [`fc74024`](https://github.com/seek-oss/vocab/commit/fc74024a375b442f77d0e32aeb4a188a0315a52f)]:
  - @vocab/core@1.2.0
  - @vocab/types@1.1.2

## 1.1.0

### Minor Changes

- [`66ed22c`](https://github.com/seek-oss/vocab/commit/66ed22cac6f89018d5fd69fd6f6408e090e1a382) [#93](https://github.com/seek-oss/vocab/pull/93) Thanks [@askoufis](https://github.com/askoufis)! - Add an optional `deleteUnusedKeys` flag to the `push` function. If set to `true`, unused keys will be deleted from Phrase after translations are pushed.

  **EXAMPLE USAGE**:

  ```js
  import { push } from '@vocab/phrase';

  const vocabConfig = {
    devLanguage: 'en',
    language: ['en', 'fr']
  };

  await push(
    { branch: 'myBranch', deleteUnusedKeys: true },
    vocabConfig
  );
  ```

### Patch Changes

- [`159d559`](https://github.com/seek-oss/vocab/commit/159d559c87c66c3e91c707fb45a1f67ebec07b4d) [#91](https://github.com/seek-oss/vocab/pull/91) Thanks [@askoufis](https://github.com/askoufis)! - Improve error message when Phrase doesn't return any translations for the dev language

## 1.0.1

### Patch Changes

- [`20eec77`](https://github.com/seek-oss/vocab/commit/20eec770705d05048ad8b32575cb92720b887f5b) [#76](https://github.com/seek-oss/vocab/pull/76) Thanks [@askoufis](https://github.com/askoufis)! - `vocab pull` no longer errors when phrase returns no translations for a configured language

## 1.0.0

### Major Changes

- [`3031054`](https://github.com/seek-oss/vocab/commit/303105440851db6126f0606e1607745b27dd981c) [#51](https://github.com/seek-oss/vocab/pull/51) Thanks [@jahredhope](https://github.com/jahredhope)! - Release v1.0.0

  Release Vocab as v1.0.0 to signify a stable API and support future [semver versioning](https://semver.org/) releases.

  Vocab has seen a lot of iteration and changes since it was first published on 20 November 2020. We are now confident with the API and believe Vocab is ready for common use.

### Patch Changes

- Updated dependencies [[`0074382`](https://github.com/seek-oss/vocab/commit/007438273ef70f5d5ded45777933651ad8df36f6), [`3031054`](https://github.com/seek-oss/vocab/commit/303105440851db6126f0606e1607745b27dd981c)]:
  - @vocab/core@1.0.0
  - @vocab/types@1.0.0

## 0.0.11

### Patch Changes

- Updated dependencies [[`5b1fdc0`](https://github.com/seek-oss/vocab/commit/5b1fdc019522b12e7ef94b2fec57b54a9310d41c)]:
  - @vocab/core@0.0.11
  - @vocab/types@0.0.9

## 0.0.10

### Patch Changes

- Updated dependencies [[`7c96a14`](https://github.com/seek-oss/vocab/commit/7c96a142f602132d38c1df1a47a1f4657dc5c94c)]:
  - @vocab/core@0.0.10

## 0.0.9

### Patch Changes

- Updated dependencies [[`3034bd3`](https://github.com/seek-oss/vocab/commit/3034bd3de610a9d1f3bfbd8caefa27064dee2710), [`c110745`](https://github.com/seek-oss/vocab/commit/c110745b79df1a8ade6b1d8a49e798b04a7b95e1)]:
  - @vocab/core@0.0.9

## 0.0.8

### Patch Changes

- Updated dependencies [[`f2fca67`](https://github.com/seek-oss/vocab/commit/f2fca679c66ae65405a0aa24f0a0e472026aad0d)]:
  - @vocab/core@0.0.8
  - @vocab/types@0.0.8

## 0.0.7

### Patch Changes

- [`283bcad`](https://github.com/seek-oss/vocab/commit/283bcada06e622ab14ed891743ed3f55cf09e245) [#33](https://github.com/seek-oss/vocab/pull/33) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Move all vocab files to single directory with configurable suffix

- Updated dependencies [[`283bcad`](https://github.com/seek-oss/vocab/commit/283bcada06e622ab14ed891743ed3f55cf09e245), [`ad0d240`](https://github.com/seek-oss/vocab/commit/ad0d2404545ded8e11621eae8f29467ff3352366), [`f3992ef`](https://github.com/seek-oss/vocab/commit/f3992efbf08939ebf853fac650a49cc46dc51dfb), [`f3992ef`](https://github.com/seek-oss/vocab/commit/f3992efbf08939ebf853fac650a49cc46dc51dfb)]:
  - @vocab/core@0.0.7
  - @vocab/types@0.0.7

## 0.0.6

### Patch Changes

- [`80a46c0`](https://github.com/seek-oss/vocab/commit/80a46c01a55408675f5822c3618519f80136c3ab) [#27](https://github.com/seek-oss/vocab/pull/27) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Add `ignore` config for ignoring files/folders from cli scripts

* [`80a46c0`](https://github.com/seek-oss/vocab/commit/80a46c01a55408675f5822c3618519f80136c3ab) [#27](https://github.com/seek-oss/vocab/pull/27) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Ignore node_modules from push, pull and compile scripts

* Updated dependencies [[`80a46c0`](https://github.com/seek-oss/vocab/commit/80a46c01a55408675f5822c3618519f80136c3ab), [`80a46c0`](https://github.com/seek-oss/vocab/commit/80a46c01a55408675f5822c3618519f80136c3ab)]:
  - @vocab/core@0.0.6
  - @vocab/types@0.0.6

## 0.0.5

### Patch Changes

- Updated dependencies [[`371ed16`](https://github.com/seek-oss/vocab/commit/371ed16a232a04dab13afa7e2b352dfb6724eea4), [`c222d68`](https://github.com/seek-oss/vocab/commit/c222d68a3c0c24723a338eccb959798881f6a118)]:
  - @vocab/core@0.0.5

## 0.0.4

### Patch Changes

- [`5f5c581`](https://github.com/seek-oss/vocab/commit/5f5c581a65bff28729ee19e1ec0bdea488a9d6c2) [#19](https://github.com/seek-oss/vocab/pull/19) Thanks [@jahredhope](https://github.com/jahredhope)! - Compile useable TypeScript importable files with `vocab compile`.

  The new `vocab compile` step replaces `vocab generate-types` in creating a fully functional **translations.ts** file.

  This allows vocab to be used **without the Webpack Plugin**, however use of the plugin is still heavily advised to ensure optimal loading of translation content on the web.

  Support for unit testing is now better than ever! The newly created **translations.ts** means your unit test code will see the same code as available while rendering.

  See the [documentation](https://github.com/seek-oss/vocab) for further usage details.

* [`02f943c`](https://github.com/seek-oss/vocab/commit/02f943ca892913b41f9e4720a72400777cf14b3d) [#17](https://github.com/seek-oss/vocab/pull/17) Thanks [@jahredhope](https://github.com/jahredhope)! - Add additional debug traces

* Updated dependencies [[`5f5c581`](https://github.com/seek-oss/vocab/commit/5f5c581a65bff28729ee19e1ec0bdea488a9d6c2), [`02f943c`](https://github.com/seek-oss/vocab/commit/02f943ca892913b41f9e4720a72400777cf14b3d)]:
  - @vocab/core@0.0.4
  - @vocab/types@0.0.5

## 0.0.3

### Patch Changes

- [`08de30d`](https://github.com/seek-oss/vocab/commit/08de30d338c2a5ebdcf14da7c736dddf22e7ca9e) [#14](https://github.com/seek-oss/vocab/pull/14) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Add ability to override files namespace with \$namespace

* [`26b52f4`](https://github.com/seek-oss/vocab/commit/26b52f4878ded440841e08c858bdc9e685500c2a) [#16](https://github.com/seek-oss/vocab/pull/16) Thanks [@jahredhope](https://github.com/jahredhope)! - Enable debugging with DEBUG environment variable

* Updated dependencies [[`08de30d`](https://github.com/seek-oss/vocab/commit/08de30d338c2a5ebdcf14da7c736dddf22e7ca9e), [`ed6cf40`](https://github.com/seek-oss/vocab/commit/ed6cf408973f2e9c4d07a71fcb52f40294ebaf65), [`26b52f4`](https://github.com/seek-oss/vocab/commit/26b52f4878ded440841e08c858bdc9e685500c2a), [`b5a5a05`](https://github.com/seek-oss/vocab/commit/b5a5a05a5bb87b48e6e9160af75f555728143ea2)]:
  - @vocab/core@0.0.3
  - @vocab/types@0.0.4

## 0.0.2

### Patch Changes

- Updated dependencies [[`4710f34`](https://github.com/seek-oss/vocab/commit/4710f341f2827643e3eff69ef7e26d44ec6e8a2b), [`4710f34`](https://github.com/seek-oss/vocab/commit/4710f341f2827643e3eff69ef7e26d44ec6e8a2b)]:
  - @vocab/types@0.0.3
  - @vocab/core@0.0.2
