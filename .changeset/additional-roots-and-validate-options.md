---
'@vocab/core': minor
---

Add optional `additionalRoots` and `validate.includeNodeModules` config options

- Add optional `additionalRoots` to `UserConfig` so `compile`, `watch`, and `validate` can include additional directories (such as workspace packages in a monorepo) alongside `projectRoot` without scanning `node_modules` inside those additional roots.
- Add optional `validate.includeNodeModules` to `UserConfig` (defaulting to `true`) so consumers can opt out of scanning `node_modules` during validation.
