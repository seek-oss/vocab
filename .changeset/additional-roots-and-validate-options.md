---
'@vocab/core': minor
---

Add optional `additionalRoots` config and `validate` `includeNodeModules` option

- Add optional `additionalRoots` to `UserConfig` so `compile`, `watch`, and `validate` can include additional directories (such as workspace packages in a monorepo) alongside `projectRoot` without scanning `node_modules` inside those additional roots.
- Add optional `{ includeNodeModules?: boolean }` options parameter to `validate()` (defaulting to `true`).
