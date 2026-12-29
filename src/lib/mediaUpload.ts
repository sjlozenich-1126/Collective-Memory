export interface ProcessedMediaResult {
  dataUrl: string;
  originalKB: number;
  finalKB: number;
  width?: number;
  height?: number;
  format: string;
  note?: string;
}

const DEFAULT_IMAGE_MAX_CHARS = 260_000; // ~195 KB binary, safe inside 1 MB Firestore doc
export const INLINE_IMAGE_MAX_CHARS = 160_000; // ~120 KB binary, allows multiple images per doc
const MAX_SMALL_AV_BYTES = 360_000;

function readFileAsDataUrlRaw(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read file data.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error('Your browser could not decode this image format. Try JPG, PNG, or WebP.'));
    img.src = src;
  });
}

function canvasToBestDataUrl(
  canvas: HTMLCanvasElement,
  quality: number
): { dataUrl: string; format: string } {
  const webp = canvas.toDataURL('image/webp', quality);
  if (webp.startsWith('data:image/webp')) {
    const jpeg = canvas.toDataURL('image/jpeg', quality);
    return webp.length <= jpeg.length
      ? { dataUrl: webp, format: 'WebP' }
      : { dataUrl: jpeg, format: 'JPEG' };
  }
  return { dataUrl: canvas.toDataURL('image/jpeg', quality), format: 'JPEG' };
}

export async function processUploadedImage(
  file: File,
  maxDataUrlChars = DEFAULT_IMAGE_MAX_CHARS
): Promise<ProcessedMediaResult> {
  const originalKB = Math.max(1, Math.round(file.size / 1024));
  const rawDataUrl = await readFileAsDataUrlRaw(file);

  // Preserve small animated GIFs untouched so animation stays intact
  if (file.type === 'image/gif' && rawDataUrl.length <= maxDataUrlChars) {
    return {
      dataUrl: rawDataUrl,
      originalKB,
      finalKB: originalKB,
      format: 'GIF',
    };
  }

  // Keep already-tiny images untouched when safe
  if (
    rawDataUrl.length <= maxDataUrlChars &&
    (file.type === 'image/jpeg' || file.type === 'image/webp' || file.type === 'image/png')
  ) {
    return {
      dataUrl: rawDataUrl,
      originalKB,
      finalKB: Math.max(1, Math.round((rawDataUrl.length * 0.75) / 1024)),
      format: file.type.replace('image/', '').toUpperCase(),
    };
  }

  // Otherwise automatically resize & compress in browser so any camera/phone photo uploads smoothly
  const img = await loadImageElement(rawDataUrl);
  const naturalW = img.naturalWidth || img.width || 1200;
  const naturalH = img.naturalHeight || img.height || 800;

  const maxDims = [1600, 1400, 1200, 1024, 880, 760, 640];
  const qualities = [0.84, 0.76, 0.68, 0.6, 0.52, 0.44];

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image optimization is unavailable in this browser.');
  }

  let best: { dataUrl: string; format: string; width: number; height: number } | null = null;

  for (const maxDim of maxDims) {
    const scale = Math.min(1, maxDim / Math.max(naturalW, naturalH));
    const targetW = Math.max(1, Math.round(naturalW * scale));
    const targetH = Math.max(1, Math.round(naturalH * scale));
    canvas.width = targetW;
    canvas.height = targetH;
    ctx.clearRect(0, 0, targetW, targetH);
    ctx.fillStyle = '#0d0d0c';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    for (const quality of qualities) {
      const candidate = canvasToBestDataUrl(canvas, quality);
      best = { ...candidate, width: targetW, height: targetH };
      if (candidate.dataUrl.length <= maxDataUrlChars) {
        return {
          dataUrl: candidate.dataUrl,
          originalKB,
          finalKB: Math.max(1, Math.round((candidate.dataUrl.length * 0.75) / 1024)),
          width: targetW,
          height: targetH,
          format: candidate.format,
          note:
            file.type === 'image/gif'
              ? 'Large GIF was converted to a static optimized frame to fit cloud storage.'
              : undefined,
        };
      }
    }
  }

  if (best && best.dataUrl.length <= 390_000) {
    return {
      dataUrl: best.dataUrl,
      originalKB,
      finalKB: Math.max(1, Math.round((best.dataUrl.length * 0.75) / 1024)),
      width: best.width,
      height: best.height,
      format: best.format,
    };
  }

  throw new Error(
    `Even after compression, "${file.name}" is still too large for cloud storage. Try cropping it or using a hosted link.`
  );
}

export async function processUploadedMediaFile(
  file: File,
  options?: { inlineImage?: boolean }
): Promise<ProcessedMediaResult> {
  if (file.type.startsWith('image/')) {
    return processUploadedImage(
      file,
      options?.inlineImage ? INLINE_IMAGE_MAX_CHARS : DEFAULT_IMAGE_MAX_CHARS
    );
  }

  const originalKB = Math.max(1, Math.round(file.size / 1024));
  if (file.size > MAX_SMALL_AV_BYTES) {
    throw new Error(
      `This ${file.type.startsWith('video/') ? 'video' : 'audio'} file is ${originalKB} KB. Large videos and audio should be hosted (e.g., YouTube, Vimeo, or cloud file storage) and pasted as a link.`
    );
  }

  const dataUrl = await readFileAsDataUrlRaw(file);
  return {
    dataUrl,
    originalKB,
    finalKB: originalKB,
    format: file.type.split('/')[1]?.toUpperCase() || 'FILE',
  };
}

export function titleFromFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
