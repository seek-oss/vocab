---
'@vocab/core': patch
---

Report `null` and string translation entries as validation errors and skip them, instead of throwing a `TypeError` when loading the dev language file or silently dropping every translation in an alt language file
