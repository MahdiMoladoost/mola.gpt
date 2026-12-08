# Raster artwork

Generated imagery is prepared separately as WebP files. The repository retains its SVG fallback until the binary assets are committed. Extract the asset bundle at repository root; it supplies public/art/raster/*.webp and lib/artwork.json with rasterEnabled true. Run npm test and npm run build, then commit the assets and config. Do not enable the switch without the complete image set. The original vector brand mark is intentionally retained.
