let upscalerPromise;

self.onmessage = async ({ data }) => {
  if (data.type !== 'upscale') return;

  try {
    const { RawImage, pipeline } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3/+esm');
    const input = await RawImage.read(data.image);
    if (!upscalerPromise) {
      upscalerPromise = pipeline('image-to-image', 'Xenova/swin2SR-classical-sr-x2-64', {
        dtype: 'q8',
        progress_callback: event => {
          if (typeof event.progress === 'number') {
            self.postMessage({ type: 'progress', progress: event.progress, file: event.file });
          }
        }
      }).catch(error => {
        upscalerPromise = null;
        throw error;
      });
    }

    self.postMessage({ type: 'status', status: 'Running AI super-resolution in background…' });
    const output = await (await upscalerPromise)(input);
    const rgba = output.rgba();
    self.postMessage({
      type: 'result',
      width: rgba.width,
      height: rgba.height,
      data: rgba.data.buffer
    }, [rgba.data.buffer]);
  } catch (error) {
    self.postMessage({ type: 'error', message: error instanceof Error ? error.message : String(error) });
  }
};
