# TOPAZZ

A browser-based photo and video enhancement demo. Serve this folder over HTTP (for example, run `python3 -m http.server 8000` here and open `http://localhost:8000`) so the browser can load the AI runtime and model. There is no build step or dependency installation.

## What works

- Load a local image or video by file picker or drag and drop.
- Adjust enhancement intensity from 0–100% and choose AI super-resolution, Detail recovery, Natural clarity, or Denoise & clean.
- Run AI super-resolution on photos using the `Xenova/swin2SR-classical-sr-x2-64` model via Transformers.js and export the result as PNG/JPG. The model weights are downloaded from Hugging Face the first time and cached by the browser.
- Preview browser-based adjustments, scale still-image output up to 2×, and export an enhanced PNG/JPG.
- Preview video with live CSS adjustments and export a processed WebM recording in browsers supporting `MediaRecorder` and canvas capture.
- Photos are processed locally in the browser and are not uploaded. An internet connection is needed to load the runtime and model on first use.

## Important limitations

This is not an implementation of Topaz Video AI. The AI photo option uses a pretrained Swin2SR x2 image super-resolution model (Apache-2.0) and runs inference in the browser; actual output dimensions follow the selected scale. The other photo styles are conventional pixel adjustments, not AI. Video preview and export still use browser filters rather than AI, and export is silent WebM dependent on browser capabilities. Model download and inference performance depend on your connection, browser, and hardware.

For larger images or production use, move pixel processing off the main thread (e.g. Web Workers/WebGPU) and add broader model and browser support.
