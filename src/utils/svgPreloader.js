import { SVG_CATALOG_A } from '../art/svgCatalogA';
import { SVG_CATALOG_B } from '../art/svgCatalogB';

function svgStringToDataUri(svgString) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
}

async function rasterizeSvgToImageUrl(key, entry) {
  const { svg, width, height } = entry;
  const fallbackUri = svgStringToDataUri(svg);

  try {
    const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const svgObjectUrl = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.width = width;
    img.height = height;

    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = svgObjectUrl;
    });

    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      URL.revokeObjectURL(svgObjectUrl);
      return fallbackUri;
    }

    ctx.scale(dpr, dpr);
    ctx.drawImage(img, 0, 0, width, height);
    URL.revokeObjectURL(svgObjectUrl);

    const pngBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!pngBlob) {
      return fallbackUri;
    }

    const pngUrl = URL.createObjectURL(pngBlob);
    // Pre-decode PNG so scroll reveal has zero jank
    const preloadImg = new Image();
    preloadImg.src = pngUrl;
    if (typeof preloadImg.decode === 'function') {
      await preloadImg.decode().catch(() => {});
    }
    return pngUrl;
  } catch {
    return fallbackUri;
  }
}

function waitForFontsWithTimeout(timeoutMs = 2400) {
  if (typeof document === 'undefined' || !document.fonts?.ready) {
    return Promise.resolve();
  }
  return Promise.race([
    document.fonts.ready.catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, timeoutMs))
  ]);
}

function preloadOptionalPhoto(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Pre-renders every SVG illustration once to PNG images behind the alpona loader
 * and preloads fonts + any attached user photos in /public/photos/.
 */
export async function preloadAllAssets(storyPhotos = [], onProgress) {
  const catalog = { ...SVG_CATALOG_A, ...SVG_CATALOG_B };
  const keys = Object.keys(catalog);
  const totalTasks = keys.length + storyPhotos.length + 1;
  let completed = 0;

  const tick = () => {
    completed += 1;
    if (onProgress) {
      onProgress(Math.min(100, Math.round((completed / totalTasks) * 100)));
    }
  };

  const assets = {};

  // Process in small batches so mobile main thread stays responsive during load
  const batchSize = 4;
  for (let i = 0; i < keys.length; i += batchSize) {
    const slice = keys.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (key) => {
        assets[key] = await rasterizeSvgToImageUrl(key, catalog[key]);
        tick();
      })
    );
  }

  const availablePhotos = {};
  await Promise.all(
    storyPhotos.map(async (item) => {
      const ok = await preloadOptionalPhoto(item.src);
      if (ok) availablePhotos[item.id] = ok;
      tick();
    })
  );

  await waitForFontsWithTimeout();
  tick();

  return { assets, availablePhotos };
}
