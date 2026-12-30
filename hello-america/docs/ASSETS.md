# Graphics inventory

The manifest contains 114 PNG files divided into 10 directories. The standalone graphics ZIP contains the same asset tree as the web app.

- **brand/** — Mít du ký logo lockup: circular otter mark plus stacked wordmark, transparent field.
- **characters/** — six transparent Mít poses, plus original avatar and mentor mascot references.
- **icons/** — twenty clean transparent icon sprites, four additional reference badge exports and exact reference icons.
- **scenes/** — clean adventure town, explorer hero, reading room, manufacturing floor, river town; original map, hero, banners and companion art.
- **states/** — text-free TX, NC, SC, GA, CA, TN illustrations and exact state crops.
- **cities/** — text-free Houston, Dallas–Fort Worth, Austin, San Antonio illustrations and exact city crops.
- **buildings/** — ten rectangular cutouts from the clean adventure town: housing, factory, school, English library, grocery market, transit station, bank, future garden, fountain and bridge.
- **decorations/** — reusable sidebar scenery, mountains and mentor illustration trims.
- **atlases/** — clean source image sheets: icons (5x4), characters (3x2), scenic artwork (2x2), and state/city postcard art (5x2).
- **originals/** — all four concept screenshots, unchanged.

Use the canonical names without `-reference` for clean artwork. Files ending in `-reference` are exact rectangular crops of the flattened mockups, which may retain background color, speech bubbles, graphic labels or surrounding scenic elements. The clean generated assets are closely coordinated recreations, not exact layered extraction. Buildings are scene cutouts, not alpha-isolated sprite silhouettes. The Mít du ký wordmark is a transparent PNG, not a vector logo.

The atlas source files preserve their original pixels. To repeat the splits, install ImageMagick 7 and run `bash scripts/slice-atlases.sh` from the repo. To repeat the reference crops, run `bash scripts/export-reference-crops.sh`. Then run `node scripts/manifest.mjs` to update both manifests. Neither ImageMagick nor the export scripts are necessary for normal development.
