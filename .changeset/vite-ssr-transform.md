---
'@vocab/vite': minor
---

Transform `.vocab` files during SSR builds using `vocabConfig`

- In non-client (SSR / server) Vite build environments, transform `*.vocab/index.*` files from their sibling `translations.json` files into synchronous `@vocab/core/runtime` modules using the app's `vocabConfig` (without emitting client preload chunks).
- Fall back to leaving precompiled `.vocab` files untouched when no sibling `translations.json` file is present.
