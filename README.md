# TOPAZZ

A browser-based photo and video enhancement demo. Serve this folder over HTTP (for example, `python3 -m http.server 8000`) and open `http://localhost:8000`.

## What works

- Load local photos or videos by file picker or drag and drop.
- Use AI super-resolution, Detail recovery, Natural clarity, or Denoise & clean.
- Run AI super-resolution locally in the browser using `Xenova/swin2SR-classical-sr-x2-64` via Transformers.js.
- Automatically resize very large photos before AI inference to prevent browser crashes and excessive memory use.
- Export enhanced photos as PNG or JPG.

## AI safety limits

AI input is limited to 1,200 pixels on each side and 1.4 megapixels. Output canvases are limited to 4,096 pixels on a side and 16 megapixels. This keeps 2K and common desktop images responsive on most phones and laptops. The model weights download once and are cached by the browser.

For production use, move large image processing to Web Workers or WebGPU and use tiled inference for high-resolution exports.
