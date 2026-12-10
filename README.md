# Italian Wardrobe — Mannequin Board 360 · 3.1 HQ

Static wardrobe configurator for GitHub Pages: 63 combinations, 14 items, colour filters, favourites and budget.

## HQ workflow
The public site includes compact fallback images. Import the original-resolution Italian-Wardrobe-3.1-HQ.json in Personal Studio using **Importar pacote HQ**. Its original user reference (2048 × 1152), original studio atlas (1536 × 1024), two additional generated studio sheets and cropped face texture are decoded at native resolution and stored in IndexedDB on the user's device. No uploads occur. The status shows the loaded dimensions. The optional assets/hq/manifest.json and matching source files in the HQ assets archive can also be added to the repository to make these images available by default.

Individual views support fit-to-window, native 1:1, zoom to 400%, and PNG export; gallery thumbnails are separately scaled and cached. The 3D mode supports adaptive render resolutions up to 3× DPR, antialiasing, contoured geometry, textile bump maps, anisotropic texture filtering, a studio platform, and shadow maps up to 4096 pixels when supported by the device. Lower-quality profiles are available for slower devices.

The photographic preview remains a recolouring of two generated silhouettes and not a photo of each actual item; the model is approximate, not a scan of the wearer. Zoom does not create genuine new photographic detail. Product prices and stock are not live verified. No backend. Run with a local static HTTP server.