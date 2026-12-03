# TOPAZZ

A small, self-contained browser demo for adjustable photo and video enhancement. Open `index.html` directly in a modern browser or serve this folder with any static web server; there is no build step or dependency installation.

## What works

- Load a local image or video by file picker or drag and drop.
- Adjust enhancement intensity from 0–100% and choose AI-style smooth + sharpen, Detail recovery, Natural clarity, or Denoise & clean.
- Preview browser-based adjustments, scale still-image output up to 2×, and export an enhanced PNG/JPG.
- Preview video with live CSS adjustments and export a processed WebM recording in browsers supporting `MediaRecorder` and canvas capture.
- Media is processed locally in the browser; it is not uploaded.

## Important limitations

This is a functional UI prototype, **not an implementation of Topaz Video AI and not a trained AI model**. The AI-style photo preset approximates a smooth, crisp look with local texture averaging, contrast, and sharpening; it does not perform neural upscaling or content-aware restoration. Video preview uses CSS filters. The video export is silent WebM and depends on browser capabilities. Style names are presets, not learned model choices. Genuine neural upscaling or restoration requires suitable model weights, an inference runtime/backend, and hardware appropriate to the model. No model training or weights are included.

For larger images, video, or production use, move pixel processing off the main thread (e.g. Web Workers/WebGPU) and add a backend/runtime for properly licensed restoration models.
