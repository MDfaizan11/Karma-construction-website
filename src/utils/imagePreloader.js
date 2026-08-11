// ============================================================
// IMAGE PRELOADER
// ============================================================

let preloadStarted = false;

export function preloadImages(images, startIndex = 0, batchSize = 4) {
  // Prevent duplicate preload processes
  if (preloadStarted) {
    return;
  }

  preloadStarted = true;

  const loadBatch = (index) => {
    // Finished
    if (index >= images.length) {
      return;
    }

    // Get next batch
    const batch = images.slice(index, index + batchSize);

    batch.forEach((src) => {
      const img = new Image();

      img.decoding = "async";
      img.src = src;
    });

    // Load next batch later
    setTimeout(() => {
      loadBatch(index + batchSize);
    }, 1000);
  };

  // Start after browser is idle
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(
      () => {
        loadBatch(startIndex);
      },
      {
        timeout: 3000,
      },
    );
  } else {
    setTimeout(() => {
      loadBatch(startIndex);
    }, 2000);
  }
}
