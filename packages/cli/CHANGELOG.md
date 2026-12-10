# @vocab/cli

## 2.3.1

### Patch Changes

- Updated dependencies [[`9861cdb`](https://github.com/seek-oss/vocab/commit/9861cdbd70fa78560fa6c0768ae6dd8069c2662a)]:
  - @vocab/core@1.9.1
  - @vocab/phrase@2.2.6

## 2.3.0

### Minor Changes

- [#441](https://github.com/seek-oss/vocab/pull/441) [`44f5f52`](https://github.com/seek-oss/vocab/commit/44f5f52339c39fbf6b92cf23d80e3209ca9ac0fe) Thanks [@askoufis](https://github.com/askoufis)! - Publish the CLI as ESM instead of CommonJS. The CLI now supports ESM Vocab config files (`vocab.config.mjs`, or `vocab.config.js` in a `"type": "module"` package).

### Patch Changes

- Updated dependencies [[`44f5f52`](https://github.com/seek-oss/vocab/commit/44f5f52339c39fbf6b92cf23d80e3209ca9ac0fe), [`44f5f52`](https://github.com/seek-oss/vocab/commit/44f5f52339c39fbf6b92cf23d80e3209ca9ac0fe)]:
  - @vocab/core@1.9.0
  - @vocab/phrase@2.2.5

## 2.2.4

### Patch Changes

- [#433](https://github.com/seek-oss/vocab/pull/433) [`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d) Thanks [@SpiralLogic](https://github.com/SpiralLogic)! - Require Node.js `^20.19.0 || >=22.12.0` to load ESM-only FormatJS from CommonJS.

  This is not a breaking change. These packages already depended on recent Node.js versions in practice; `engines` now states that requirement.

  Running Vocab on AWS Lambda is a corner case that this change doesn't specifically account for. If you run Vocab on AWS Lambda, you may need to re-enable the `--experimental-require-module` flag, as [it is disabled by default](https://aws.amazon.com/blogs/compute/node-js-24-runtime-now-available-in-aws-lambda/#:~:text=lambda%20allows%20you%20to%20re-enable%20these%20features%20by%20adding%20the%20--experimental-require-module%20flag) at the time of writing.

- Updated dependencies [[`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d), [`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d)]:
  - @vocab/core@1.8.3
  - @vocab/phrase@2.2.4

## 2.2.3

### Patch Changes

- Updated dependencies [[`4bac576`](https://github.com/seek-oss/vocab/commit/4bac5767a8b270128f6c097b0e8db97c238cbd81)]:
  - @vocab/core@1.8.2
  - @vocab/phrase@2.2.3

## 2.2.2

### Patch Changes

- Updated dependencies [[`e786061`](https://github.com/seek-oss/vocab/commit/e7860617b39bd395ae8be0daf7b2ca308f25f600)]:
  - @vocab/core@1.8.1
  - @vocab/phrase@2.2.2

## 2.2.1

### Patch Changes

- Updated dependencies [[`9aca117`](https://github.com/seek-oss/vocab/commit/9aca1177577eb638a6fa893d24de5929003ba24c), [`73a37c3`](https://github.com/seek-oss/vocab/commit/73a37c3a0ebe72de160621fac6a6573531e8ac37)]:
  - @vocab/core@1.8.0
  - @vocab/phrase@2.2.1

## 2.2.0

### Minor Changes

- [#379](https://github.com/seek-oss/vocab/pull/379) [`f95fd2a`](https://github.com/seek-oss/vocab/commit/f95fd2ae44c7add493e86929c918acb9d8d81788) Thanks [@jahredhope](https://github.com/jahredhope)! - Add auto-translate feature for push command

  Adds a new `--auto-translate` flag to the `vocab push` command that enables automatic translation for missing translations in the Phrase platform. When enabled, this flag instructs Phrase to automatically translate any missing keys using machine translation.

### Patch Changes

- Updated dependencies [[`f95fd2a`](https://github.com/seek-oss/vocab/commit/f95fd2ae44c7add493e86929c918acb9d8d81788)]:
  - @vocab/phrase@2.2.0

## 2.1.12

### Patch Changes

- [#377](https://github.com/seek-oss/vocab/pull/377) [`12d07bc`](https://github.com/seek-oss/vocab/commit/12d07bca3de2e0ead5a2f066da00c4c4a981baae) Thanks [@jahredhope](https://github.com/jahredhope)! - Fix missing --branch option as string for push and pull commands.

  Since v2.1.11, CLI commands to push and pull translations only accepted `--branch` as a boolean flag due to a bug. `--branch` can now be used with a string as intended.

  **Example Usage**

  ```sh
  vocab push --branch my-branch
  vocab pull --branch my-branch
  ```

  Fixes error "error: too many arguments for 'push'. Expected 0 arguments but got 1." and "error: too many arguments for 'pull'. Expected 0 arguments but got 1."

## 2.1.11

### Patch Changes

- [#372](https://github.com/seek-oss/vocab/pull/372) [`9fd2e34`](https://github.com/seek-oss/vocab/commit/9fd2e344b61c666ac186e2478765c4d4d6a27f2f) Thanks [@askoufis](https://github.com/askoufis)! - Replace `yargs` dependency with `commander`.

## 2.1.10

### Patch Changes

- [#361](https://github.com/seek-oss/vocab/pull/361) [`4d2604f`](https://github.com/seek-oss/vocab/commit/4d2604f4c093241b3a52f75b1a113202a1b6ab64) Thanks [@askoufis](https://github.com/askoufis)! - Remove `env-ci` dependency

- Updated dependencies [[`f4ad654`](https://github.com/seek-oss/vocab/commit/f4ad654d926d3a7cdf6a477bc609a804ac4bb37c)]:
  - @vocab/core@1.7.6
  - @vocab/phrase@2.1.10

## 2.1.9

### Patch Changes

- Updated dependencies [[`5f5bdb5`](https://github.com/seek-oss/vocab/commit/5f5bdb5e323c0121491d923dcaae961c5ac3fe81)]:
  - @vocab/core@1.7.5
  - @vocab/phrase@2.1.9

## 2.1.8

### Patch Changes

- Updated dependencies [[`710649f`](https://github.com/seek-oss/vocab/commit/710649fae726227701f51410d6050fd0c17d6e3f)]:
  - @vocab/core@1.7.4
  - @vocab/phrase@2.1.8

## 2.1.7

### Patch Changes

- [#359](https://github.com/seek-oss/vocab/pull/359) [`478c86e`](https://github.com/seek-oss/vocab/commit/478c86eedc99e461540f9b7fdfcabc6da27099c7) Thanks [@askoufis](https://github.com/askoufis)! - Remove unused `fast-glob` dependency

- Updated dependencies [[`478c86e`](https://github.com/seek-oss/vocab/commit/478c86eedc99e461540f9b7fdfcabc6da27099c7), [`478c86e`](https://github.com/seek-oss/vocab/commit/478c86eedc99e461540f9b7fdfcabc6da27099c7)]:
  - @vocab/core@1.7.3
  - @vocab/phrase@2.1.7

## 2.1.6

### Patch Changes

- Updated dependencies [[`6be1c6b`](https://github.com/seek-oss/vocab/commit/6be1c6b027a8f9471c1c9858c18d2750c2f33427)]:
  - @vocab/core@1.7.2
  - @vocab/phrase@2.1.6

## 2.1.5

### Patch Changes

- Updated dependencies [[`e9d389b`](https://github.com/seek-oss/vocab/commit/e9d389b99aa8c6a93ad7464d5e6ea65e42851825)]:
  - @vocab/core@1.7.1
  - @vocab/phrase@2.1.5

## 2.1.4

### Patch Changes

- Updated dependencies [[`a5e9d25`](https://github.com/seek-oss/vocab/commit/a5e9d256be271a47457213cb4eee5499af629116), [`a5e9d25`](https://github.com/seek-oss/vocab/commit/a5e9d256be271a47457213cb4eee5499af629116)]:
  - @vocab/core@1.7.0
  - @vocab/phrase@2.1.4

## 2.1.3

### Patch Changes

- Updated dependencies [[`265326e`](https://github.com/seek-oss/vocab/commit/265326e88d3b7348ac68b30579c13e5163624960)]:
  - @vocab/core@1.6.6
  - @vocab/phrase@2.1.3

## 2.1.2

### Patch Changes

- [#330](https://github.com/seek-oss/vocab/pull/330) [`f3a6e58`](https://github.com/seek-oss/vocab/commit/f3a6e58d06c2def3f6ca4fd613b6b671a43a9d69) Thanks [@askoufis](https://github.com/askoufis)! - Publish correct hybrid CJS/ESM bundles

  This package now correctly configures and bundles CJS and ESM code. No API changes have been made.

- Updated dependencies [[`3e123e4`](https://github.com/seek-oss/vocab/commit/3e123e4ba337356b205981294f1cbbf9e4943b6a), [`f3a6e58`](https://github.com/seek-oss/vocab/commit/f3a6e58d06c2def3f6ca4fd613b6b671a43a9d69)]:
  - @vocab/core@1.6.5
  - @vocab/phrase@2.1.2

## 2.1.1

### Patch Changes

- Updated dependencies [[`5444b6a`](https://github.com/seek-oss/vocab/commit/5444b6ae5c344033672d9ae20d72c3e32c1fc70d)]:
  - @vocab/core@1.6.4
  - @vocab/phrase@2.1.1

## 2.1.0

### Minor Changes

- [#282](https://github.com/seek-oss/vocab/pull/282) [`b54de90`](https://github.com/seek-oss/vocab/commit/b54de902299d64e8e450669203a61b5116e8fcb2) Thanks [@DanDroryAu](https://github.com/DanDroryAu)! - Added a new `--ignore` flag on the cli.

### Patch Changes

- Updated dependencies [[`b54de90`](https://github.com/seek-oss/vocab/commit/b54de902299d64e8e450669203a61b5116e8fcb2)]:
  - @vocab/phrase@2.1.0

## 2.0.2

### Patch Changes

- Updated dependencies [[`2e21978`](https://github.com/seek-oss/vocab/commit/2e21978b30b04826f22f3631e9a7adef3be09dc2), [`dad4649`](https://github.com/seek-oss/vocab/commit/dad4649d2898c3ba7277598af343aac0581f7ccc)]:
  - @vocab/core@1.6.3
  - @vocab/phrase@2.0.2

## 2.0.1

### Patch Changes

- [#254](https://github.com/seek-oss/vocab/pull/254) [`17cc753`](https://github.com/seek-oss/vocab/commit/17cc7536d148030607cd047314388571a08c9810) Thanks [@jahredhope](https://github.com/jahredhope)! - Remove unused dependency on `form-data` npm package

- Updated dependencies [[`f0b80de`](https://github.com/seek-oss/vocab/commit/f0b80de146d1a4c565bda0302ef53b0e07657559), [`17cc753`](https://github.com/seek-oss/vocab/commit/17cc7536d148030607cd047314388571a08c9810)]:
  - @vocab/phrase@2.0.1

## 2.0.0

### Major Changes

- [#236](https://github.com/seek-oss/vocab/pull/236) [`3f5ffe1`](https://github.com/seek-oss/vocab/commit/3f5ffe1a73fdcdf7f47ceb7423ab241fc46a91c7) Thanks [@askoufis](https://github.com/askoufis)! - Drop support for Node.js <18

### Patch Changes

- [#236](https://github.com/seek-oss/vocab/pull/236) [`3f5ffe1`](https://github.com/seek-oss/vocab/commit/3f5ffe1a73fdcdf7f47ceb7423ab241fc46a91c7) Thanks [@askoufis](https://github.com/askoufis)! - Update dependencies

- Updated dependencies [[`3f5ffe1`](https://github.com/seek-oss/vocab/commit/3f5ffe1a73fdcdf7f47ceb7423ab241fc46a91c7), [`3f5ffe1`](https://github.com/seek-oss/vocab/commit/3f5ffe1a73fdcdf7f47ceb7423ab241fc46a91c7)]:
  - @vocab/phrase@2.0.0

## 1.4.4

### Patch Changes

- [#216](https://github.com/seek-oss/vocab/pull/216) [`44b2516`](https://github.com/seek-oss/vocab/commit/44b2516249bf7bbe5f9fb4aa915331bdc93335b5) Thanks [@renovate](https://github.com/apps/renovate)! - Update `env-ci` dependency

## 1.4.3

### Patch Changes

- Updated dependencies [[`1c1702d`](https://github.com/seek-oss/vocab/commit/1c1702d1b62804a91b53b12a8ac1d7a77dc74743)]:
  - @vocab/phrase@1.3.3
  - @vocab/core@1.6.2

## 1.4.2

### Patch Changes

- Updated dependencies [[`79a1c13`](https://github.com/seek-oss/vocab/commit/79a1c13a95c3f7b985c0ed551a79fcbc7072ff95), [`79a1c13`](https://github.com/seek-oss/vocab/commit/79a1c13a95c3f7b985c0ed551a79fcbc7072ff95)]:
  - @vocab/core@1.6.1
  - @vocab/phrase@1.3.2

## 1.4.1

### Patch Changes

- Updated dependencies [[`8228608`](https://github.com/seek-oss/vocab/commit/8228608a1c8bd2f1de0ac65401cad447b30fc0a8)]:
  - @vocab/core@1.6.0
  - @vocab/phrase@1.3.1

## 1.4.0

### Minor Changes

- [`161d698`](https://github.com/seek-oss/vocab/commit/161d698f7fd198f594a765104f02261d2e45f007) [#170](https://github.com/seek-oss/vocab/pull/170) Thanks [@jasoncheng-jora](https://github.com/jasoncheng-jora)! - Error on no translation for global key

  By default, `vocab pull` will not error if a translation is missing in Phrase for a translation with a global key.
  If you want to throw an error in this situation, pass the `--error-on-no-global-key-translation` flag:

  **EXAMPLE USAGE**:

  ```sh
  vocab pull --error-on-no-global-key-translation
  ```

### Patch Changes

- Updated dependencies [[`161d698`](https://github.com/seek-oss/vocab/commit/161d698f7fd198f594a765104f02261d2e45f007), [`161d698`](https://github.com/seek-oss/vocab/commit/161d698f7fd198f594a765104f02261d2e45f007)]:
  - @vocab/phrase@1.3.0
  - @vocab/core@1.5.0

## 1.3.7

### Patch Changes

- Updated dependencies [[`09b7179`](https://github.com/seek-oss/vocab/commit/09b7179f77311886e4c0e53ca85d2e260f51dd30)]:
  - @vocab/core@1.4.0
  - @vocab/phrase@1.2.8

## 1.3.6

### Patch Changes

- Updated dependencies [[`45cd995`](https://github.com/seek-oss/vocab/commit/45cd995034d80dda5b32310823cc139b01af36e7)]:
  - @vocab/phrase@1.2.7

## 1.3.5

### Patch Changes

- Updated dependencies [[`c0459e0`](https://github.com/seek-oss/vocab/commit/c0459e0f34f36f7d96f6cd3e2ed93b1f3f8a0756)]:
  - @vocab/phrase@1.2.6

## 1.3.4

### Patch Changes

- Updated dependencies [[`4e3c2f9`](https://github.com/seek-oss/vocab/commit/4e3c2f96111ba3f85fa9f5277934a9b43e6fd639)]:
  - @vocab/core@1.3.1
  - @vocab/phrase@1.2.5

## 1.3.3

### Patch Changes

- Updated dependencies [[`16853dd`](https://github.com/seek-oss/vocab/commit/16853dd68f62c66013fea287cc0dbeafaec46351), [`5822b5e`](https://github.com/seek-oss/vocab/commit/5822b5e820ab7bf29d283c1d1c0925eacb783c46), [`ca27748`](https://github.com/seek-oss/vocab/commit/ca27748e044fde10617e8bf4358480706583c1ef)]:
  - @vocab/core@1.3.0
  - @vocab/phrase@1.2.4

## 1.3.2

### Patch Changes

- Updated dependencies [[`ec98685`](https://github.com/seek-oss/vocab/commit/ec98685f9bc0f609a750137ca8a2793552dfabed), [`ec98685`](https://github.com/seek-oss/vocab/commit/ec98685f9bc0f609a750137ca8a2793552dfabed)]:
  - @vocab/core@1.2.5
  - @vocab/phrase@1.2.3

## 1.3.1

### Patch Changes

- Updated dependencies [[`a4944b0`](https://github.com/seek-oss/vocab/commit/a4944b062fc23296116f73c1c37fdd4f4be07ef6)]:
  - @vocab/core@1.2.4
  - @vocab/phrase@1.2.2

## 1.3.0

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

- Updated dependencies [[`30d643d`](https://github.com/seek-oss/vocab/commit/30d643d4f1e7034a862b10c9764fa9bb31251b80), [`fc74024`](https://github.com/seek-oss/vocab/commit/fc74024a375b442f77d0e32aeb4a188a0315a52f), [`30d643d`](https://github.com/seek-oss/vocab/commit/30d643d4f1e7034a862b10c9764fa9bb31251b80)]:
  - @vocab/core@1.2.0
  - @vocab/phrase@1.2.0

## 1.2.0

### Minor Changes

- [`66ed22c`](https://github.com/seek-oss/vocab/commit/66ed22cac6f89018d5fd69fd6f6408e090e1a382) [#93](https://github.com/seek-oss/vocab/pull/93) Thanks [@askoufis](https://github.com/askoufis)! - Add an optional `delete-unused-keys` flag to the `push` command. If set to `true`, unused keys will be deleted from Phrase after translations are pushed.

  **EXAMPLE USAGE**:

  ```bash
  vocab push --delete-unused-keys
  ```

### Patch Changes

- Updated dependencies [[`66ed22c`](https://github.com/seek-oss/vocab/commit/66ed22cac6f89018d5fd69fd6f6408e090e1a382), [`159d559`](https://github.com/seek-oss/vocab/commit/159d559c87c66c3e91c707fb45a1f67ebec07b4d)]:
  - @vocab/phrase@1.1.0

## 1.1.0

### Minor Changes

- [`87333d7`](https://github.com/seek-oss/vocab/commit/87333d79c4a883b07d7d8f2c272b16e2243c49bd) [#80](https://github.com/seek-oss/vocab/pull/80) Thanks [@askoufis](https://github.com/askoufis)! - Enable the creation of generated languages via the `generatedLanguages` config.
  See [the docs] for more information and examples.

  [the docs]: https://github.com/seek-oss/vocab#generated-languages

### Patch Changes

- Updated dependencies [[`87333d7`](https://github.com/seek-oss/vocab/commit/87333d79c4a883b07d7d8f2c272b16e2243c49bd)]:
  - @vocab/core@1.1.0

## 1.0.1

### Patch Changes

- [`3ec6dba`](https://github.com/seek-oss/vocab/commit/3ec6dbaad590299cc33e2d9d4a877576eb05853a) [#63](https://github.com/seek-oss/vocab/pull/63) Thanks [@jahredhope](https://github.com/jahredhope)! - Migrate to new @formatjs/icu-messageformat-parser as intl-messageformat-parser has been deprecated

- Updated dependencies [[`3ec6dba`](https://github.com/seek-oss/vocab/commit/3ec6dbaad590299cc33e2d9d4a877576eb05853a)]:
  - @vocab/core@1.0.2

## 1.0.0

### Major Changes

- [`3031054`](https://github.com/seek-oss/vocab/commit/303105440851db6126f0606e1607745b27dd981c) [#51](https://github.com/seek-oss/vocab/pull/51) Thanks [@jahredhope](https://github.com/jahredhope)! - Release v1.0.0

  Release Vocab as v1.0.0 to signify a stable API and support future [semver versioning](https://semver.org/) releases.

  Vocab has seen a lot of iteration and changes since it was first published on 20 November 2020. We are now confident with the API and believe Vocab is ready for common use.

### Patch Changes

- Updated dependencies [[`0074382`](https://github.com/seek-oss/vocab/commit/007438273ef70f5d5ded45777933651ad8df36f6), [`3031054`](https://github.com/seek-oss/vocab/commit/303105440851db6126f0606e1607745b27dd981c)]:
  - @vocab/core@1.0.0
  - @vocab/phrase@1.0.0

## 0.0.16

### Patch Changes

- Updated dependencies [[`5b1fdc0`](https://github.com/seek-oss/vocab/commit/5b1fdc019522b12e7ef94b2fec57b54a9310d41c)]:
  - @vocab/core@0.0.11
  - @vocab/phrase@0.0.11

## 0.0.15

### Patch Changes

- Updated dependencies [[`7c96a14`](https://github.com/seek-oss/vocab/commit/7c96a142f602132d38c1df1a47a1f4657dc5c94c)]:
  - @vocab/core@0.0.10
  - @vocab/phrase@0.0.10

## 0.0.14

### Patch Changes

- Updated dependencies [[`3034bd3`](https://github.com/seek-oss/vocab/commit/3034bd3de610a9d1f3bfbd8caefa27064dee2710), [`c110745`](https://github.com/seek-oss/vocab/commit/c110745b79df1a8ade6b1d8a49e798b04a7b95e1)]:
  - @vocab/core@0.0.9
  - @vocab/phrase@0.0.9

## 0.0.13

### Patch Changes

- Updated dependencies [[`f2fca67`](https://github.com/seek-oss/vocab/commit/f2fca679c66ae65405a0aa24f0a0e472026aad0d)]:
  - @vocab/core@0.0.8
  - @vocab/phrase@0.0.8

## 0.0.12

### Patch Changes

- Updated dependencies [[`283bcad`](https://github.com/seek-oss/vocab/commit/283bcada06e622ab14ed891743ed3f55cf09e245), [`ad0d240`](https://github.com/seek-oss/vocab/commit/ad0d2404545ded8e11621eae8f29467ff3352366), [`f3992ef`](https://github.com/seek-oss/vocab/commit/f3992efbf08939ebf853fac650a49cc46dc51dfb), [`f3992ef`](https://github.com/seek-oss/vocab/commit/f3992efbf08939ebf853fac650a49cc46dc51dfb)]:
  - @vocab/core@0.0.7
  - @vocab/phrase@0.0.7

## 0.0.11

### Patch Changes

- Updated dependencies [[`80a46c0`](https://github.com/seek-oss/vocab/commit/80a46c01a55408675f5822c3618519f80136c3ab), [`80a46c0`](https://github.com/seek-oss/vocab/commit/80a46c01a55408675f5822c3618519f80136c3ab)]:
  - @vocab/core@0.0.6
  - @vocab/phrase@0.0.6

## 0.0.10

### Patch Changes

- Updated dependencies [[`371ed16`](https://github.com/seek-oss/vocab/commit/371ed16a232a04dab13afa7e2b352dfb6724eea4), [`c222d68`](https://github.com/seek-oss/vocab/commit/c222d68a3c0c24723a338eccb959798881f6a118)]:
  - @vocab/core@0.0.5
  - @vocab/phrase@0.0.5

## 0.0.9

### Patch Changes

- [`5f5c581`](https://github.com/seek-oss/vocab/commit/5f5c581a65bff28729ee19e1ec0bdea488a9d6c2) [#19](https://github.com/seek-oss/vocab/pull/19) Thanks [@jahredhope](https://github.com/jahredhope)! - Compile useable TypeScript importable files with `vocab compile`.

  The new `vocab compile` step replaces `vocab generate-types` in creating a fully functional **translations.ts** file.

  This allows vocab to be used **without the Webpack Plugin**, however use of the plugin is still heavily advised to ensure optimal loading of translation content on the web.

  Support for unit testing is now better than ever! The newly created **translations.ts** means your unit test code will see the same code as available while rendering.

  See the [documentation](https://github.com/seek-oss/vocab) for further usage details.

- Updated dependencies [[`5f5c581`](https://github.com/seek-oss/vocab/commit/5f5c581a65bff28729ee19e1ec0bdea488a9d6c2), [`02f943c`](https://github.com/seek-oss/vocab/commit/02f943ca892913b41f9e4720a72400777cf14b3d)]:
  - @vocab/core@0.0.4
  - @vocab/phrase@0.0.4

## 0.0.8

### Patch Changes

- [`ed6cf40`](https://github.com/seek-oss/vocab/commit/ed6cf408973f2e9c4d07a71fcb52f40294ebaf65) [#13](https://github.com/seek-oss/vocab/pull/13) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Add validation script for identifying missing keys

* [`b5a5a05`](https://github.com/seek-oss/vocab/commit/b5a5a05a5bb87b48e6e9160af75f555728143ea2) [#15](https://github.com/seek-oss/vocab/pull/15) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Added watch mode to generate-types

* Updated dependencies [[`08de30d`](https://github.com/seek-oss/vocab/commit/08de30d338c2a5ebdcf14da7c736dddf22e7ca9e), [`ed6cf40`](https://github.com/seek-oss/vocab/commit/ed6cf408973f2e9c4d07a71fcb52f40294ebaf65), [`26b52f4`](https://github.com/seek-oss/vocab/commit/26b52f4878ded440841e08c858bdc9e685500c2a), [`b5a5a05`](https://github.com/seek-oss/vocab/commit/b5a5a05a5bb87b48e6e9160af75f555728143ea2)]:
  - @vocab/core@0.0.3
  - @vocab/phrase@0.0.3

## 0.0.7

### Patch Changes

- [`4710f34`](https://github.com/seek-oss/vocab/commit/4710f341f2827643e3eff69ef7e26d44ec6e8a2b) [#8](https://github.com/seek-oss/vocab/pull/8) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Infer `t` return type more intelligently

  The translate key function (`t`) will now infer the return type as ReactNode only when the tag syntax is used.

- Updated dependencies [[`4710f34`](https://github.com/seek-oss/vocab/commit/4710f341f2827643e3eff69ef7e26d44ec6e8a2b)]:
  - @vocab/core@0.0.2
  - @vocab/phrase@0.0.2

## 0.0.6

### Patch Changes

- [`45c4fe2`](https://github.com/seek-oss/vocab/commit/45c4fe273c5157475cb03ca57db662956ad5cbc9) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Improved type definitions for `t` function

* [`33aeb0f`](https://github.com/seek-oss/vocab/commit/33aeb0f210687b8ce57417e963bba9db7c7cb4e3) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Respect prettier config for generated typescript declarations

* Updated dependencies [[`2c7779f`](https://github.com/seek-oss/vocab/commit/2c7779f5384793af6a178f5ab4d56b6a9f09bc02)]:
  - @vocab/utils@0.0.6

## 0.0.5

### Patch Changes

- Updated dependencies [[`f7b6b5c`](https://github.com/seek-oss/vocab/commit/f7b6b5c1cdb3f72bb0a3d0c5c7a3da844b2a1c87)]:
  - @vocab/utils@0.0.5

## 0.0.4

### Patch Changes

- [`4589bce`](https://github.com/seek-oss/vocab/commit/4589bce912b7a8fb869e1c3a65d0c4c417043faf) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Support language fallbacks through `extends` config

* [`bf36f86`](https://github.com/seek-oss/vocab/commit/bf36f86a74ced4f42271b2f8fb128e995bb8c849) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Use config location as CWD

- [`f41c8f6`](https://github.com/seek-oss/vocab/commit/f41c8f67d78994bc071aca6eb20ef63421be2e96) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Access TranslationFile type from @vocab/cli instead of @vocab/types

* [`870a74b`](https://github.com/seek-oss/vocab/commit/870a74b9a15ec2cb493c3de526c599b24fd5830d) Thanks [@mattcompiles](https://github.com/mattcompiles)! - Support custom config file locations

* Updated dependencies [[`4589bce`](https://github.com/seek-oss/vocab/commit/4589bce912b7a8fb869e1c3a65d0c4c417043faf), [`215eeba`](https://github.com/seek-oss/vocab/commit/215eeba619260b349a39d99a79fc69503dba5ccf), [`bf36f86`](https://github.com/seek-oss/vocab/commit/bf36f86a74ced4f42271b2f8fb128e995bb8c849), [`870a74b`](https://github.com/seek-oss/vocab/commit/870a74b9a15ec2cb493c3de526c599b24fd5830d)]:
  - @vocab/utils@0.0.4

## 0.0.3

### Patch Changes

- Updated dependencies [[`6f2c084`](https://github.com/seek-oss/vocab/commit/6f2c08419ce5773c589901fafa7bec7a1c94d2a5)]:
  - @vocab/utils@0.0.3

## 0.0.2

### Patch Changes

- [`9f99ea7`](https://github.com/seek-oss/vocab/commit/9f99ea7c827ec4d7c21a485e17e3adbbd1c49319) Thanks [@jahredhope](https://github.com/jahredhope)! - Remove React as dependency and target node

- Updated dependencies [[`9f99ea7`](https://github.com/seek-oss/vocab/commit/9f99ea7c827ec4d7c21a485e17e3adbbd1c49319)]:
  - @vocab/utils@0.0.2
