# @vocab/rollup-plugin

## 0.1.13

### Patch Changes

- Updated dependencies [[`9861cdb`](https://github.com/seek-oss/vocab/commit/9861cdbd70fa78560fa6c0768ae6dd8069c2662a)]:
  - @vocab/core@1.9.1

## 0.1.12

### Patch Changes

- Updated dependencies [[`44f5f52`](https://github.com/seek-oss/vocab/commit/44f5f52339c39fbf6b92cf23d80e3209ca9ac0fe), [`44f5f52`](https://github.com/seek-oss/vocab/commit/44f5f52339c39fbf6b92cf23d80e3209ca9ac0fe)]:
  - @vocab/core@1.9.0

## 0.1.11

### Patch Changes

- [#433](https://github.com/seek-oss/vocab/pull/433) [`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d) Thanks [@SpiralLogic](https://github.com/SpiralLogic)! - Require Node.js `^20.19.0 || >=22.12.0` to load ESM-only FormatJS from CommonJS.

  This is not a breaking change. These packages already depended on recent Node.js versions in practice; `engines` now states that requirement.

  Running Vocab on AWS Lambda is a corner case that this change doesn't specifically account for. If you run Vocab on AWS Lambda, you may need to re-enable the `--experimental-require-module` flag, as [it is disabled by default](https://aws.amazon.com/blogs/compute/node-js-24-runtime-now-available-in-aws-lambda/#:~:text=lambda%20allows%20you%20to%20re-enable%20these%20features%20by%20adding%20the%20--experimental-require-module%20flag) at the time of writing.

- Updated dependencies [[`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d), [`ea21eee`](https://github.com/seek-oss/vocab/commit/ea21eee09497e4ae413073044d600ff98e844b7d)]:
  - @vocab/core@1.8.3

## 0.1.10

### Patch Changes

- [#422](https://github.com/seek-oss/vocab/pull/422) [`c9566b8`](https://github.com/seek-oss/vocab/commit/c9566b8f5d4b84d6c9c1d059ccb8954c6ffd077a) Thanks [@askoufis](https://github.com/askoufis)! - Update `memoize` dependency to `^11.0.0`

## 0.1.9

### Patch Changes

- Updated dependencies [[`4bac576`](https://github.com/seek-oss/vocab/commit/4bac5767a8b270128f6c097b0e8db97c238cbd81)]:
  - @vocab/core@1.8.2

## 0.1.8

### Patch Changes

- Updated dependencies [[`e786061`](https://github.com/seek-oss/vocab/commit/e7860617b39bd395ae8be0daf7b2ca308f25f600)]:
  - @vocab/core@1.8.1

## 0.1.7

### Patch Changes

- Updated dependencies [[`9aca117`](https://github.com/seek-oss/vocab/commit/9aca1177577eb638a6fa893d24de5929003ba24c), [`73a37c3`](https://github.com/seek-oss/vocab/commit/73a37c3a0ebe72de160621fac6a6573531e8ac37)]:
  - @vocab/core@1.8.0

## 0.1.6

### Patch Changes

- Updated dependencies [[`f4ad654`](https://github.com/seek-oss/vocab/commit/f4ad654d926d3a7cdf6a477bc609a804ac4bb37c)]:
  - @vocab/core@1.7.6

## 0.1.5

### Patch Changes

- Updated dependencies [[`5f5bdb5`](https://github.com/seek-oss/vocab/commit/5f5bdb5e323c0121491d923dcaae961c5ac3fe81)]:
  - @vocab/core@1.7.5

## 0.1.4

### Patch Changes

- Updated dependencies [[`710649f`](https://github.com/seek-oss/vocab/commit/710649fae726227701f51410d6050fd0c17d6e3f)]:
  - @vocab/core@1.7.4

## 0.1.3

### Patch Changes

- Updated dependencies [[`478c86e`](https://github.com/seek-oss/vocab/commit/478c86eedc99e461540f9b7fdfcabc6da27099c7), [`478c86e`](https://github.com/seek-oss/vocab/commit/478c86eedc99e461540f9b7fdfcabc6da27099c7)]:
  - @vocab/core@1.7.3

## 0.1.2

### Patch Changes

- Updated dependencies [[`6be1c6b`](https://github.com/seek-oss/vocab/commit/6be1c6b027a8f9471c1c9858c18d2750c2f33427)]:
  - @vocab/core@1.7.2

## 0.1.1

### Patch Changes

- Updated dependencies [[`e9d389b`](https://github.com/seek-oss/vocab/commit/e9d389b99aa8c6a93ad7464d5e6ea65e42851825)]:
  - @vocab/core@1.7.1

## 0.1.0

### Minor Changes

- [#351](https://github.com/seek-oss/vocab/pull/351) [`a5e9d25`](https://github.com/seek-oss/vocab/commit/a5e9d256be271a47457213cb4eee5499af629116) Thanks [@askoufis](https://github.com/askoufis)! - Initial release

### Patch Changes

- Updated dependencies [[`a5e9d25`](https://github.com/seek-oss/vocab/commit/a5e9d256be271a47457213cb4eee5499af629116), [`a5e9d25`](https://github.com/seek-oss/vocab/commit/a5e9d256be271a47457213cb4eee5499af629116)]:
  - @vocab/core@1.7.0
