import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { FIREBASE_PROJECT_ID, auth, storage } from './firebase';

export interface ProcessedMediaResult {
  dataUrl: string;
  originalKB: number;
  finalKB: number;
  width?: number;
  height?: number;
  format: string;
  storageType?: 'cloud-storage' | 'inline-db';
  note?: string;
}

const DEFAULT_IMAGE_MAX_CHARS = 260_000; // ~195 KB binary for static fallback
const GIF_INLINE_MAX_CHARS = 800_000; // ~600 KB binary max animated GIF when Storage isn't enabled
export const INLINE_IMAGE_MAX_CHARS = 160_000; // ~120 KB binary fallback for inline multi-image docs
const MAX_SMALL_AV_BYTES = 360_000;
const MAX_CLOUD_STORAGE_BYTES = 50 * 1024 * 1024; // 50 MB per uploaded GIF/photo/video/audio

export const STORAGE_SETUP_URL = `https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/storage`;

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
      reject(new Error('Your browser could not decode this image format. Try JPG, PNG, WebP, or GIF.'));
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

function safeStorageFilename(filename: string): string {
  return filename
    .toLowerCase()
    .replace(/[^a-z0-9._\-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

async function tryUploadToCloudStorage(
  file: File,
  folder: 'images' | 'videos' | 'audio'
): Promise<string | null> {
  if (!auth.currentUser) return null;
  if (file.size > MAX_CLOUD_STORAGE_BYTES) {
    throw new Error(`This file exceeds the 50 MB cloud upload limit (${Math.round(file.size / (1024 * 1024))} MB).`);
  }

  const objectPath = `archive-media/${folder}/${Date.now()}-${safeStorageFilename(file.name || 'upload')}`;
  const storageRef = ref(storage, objectPath);

  const timeoutMs = 15_000;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const uploadPromise = uploadBytes(storageRef, file, {
      contentType: file.type || undefined,
      cacheControl: 'public, max-age=31536000, immutable',
    }).then((snap) => getDownloadURL(snap.ref));

    const timeoutPromise = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('storage-timeout')), timeoutMs);
    });

    return await Promise.race([uploadPromise, timeoutPromise]);
  } catch (err) {
    console.warn('Firebase Cloud Storage unavailable, using fallback:', err);
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function detectFileFormat(file: File): string {
  if (file.type === 'image/gif') return 'GIF';
  if (file.type === 'image/webp') return 'WebP';
  if (file.type === 'image/png') return 'PNG';
  if (file.type === 'image/jpeg') return 'JPEG';
  return file.type.split('/')[1]?.toUpperCase() || 'FILE';
}

export async function processUploadedImage(
  file: File,
  maxDataUrlChars = DEFAULT_IMAGE_MAX_CHARS
): Promise<ProcessedMediaResult> {
  const originalKB = Math.max(1, Math.round(file.size / 1024));
  const isGif = file.type === 'image/gif' || /\.gif$/i.test(file.name);

  // 1. Always try Firebase Cloud Storage first so animated GIFs and full-res photos stay 100% original
  const cloudUrl = await tryUploadToCloudStorage(file, 'images');
  if (cloudUrl) {
    return {
      dataUrl: cloudUrl,
      originalKB,
      finalKB: originalKB,
      format: isGif ? 'GIF (Animated)' : detectFileFormat(file),
      storageType: 'cloud-storage',
    };
  }

  // 2. Fallback for GIFs: NEVER flatten an animated GIF into a static frame!
  const rawDataUrl = await readFileAsDataUrlRaw(file);
  if (isGif) {
    if (rawDataUrl.length <= GIF_INLINE_MAX_CHARS) {
      return {
        dataUrl: rawDataUrl,
        originalKB,
        finalKB: originalKB,
        format: 'GIF (Animated)',
        storageType: 'inline-db',
      };
    }
    throw new Error(
      `This animated GIF is ${originalKB} KB, which is too large for inline database storage (max ~600 KB). To upload larger animated GIFs without losing animation, enable Firebase Storage once in the Firebase Console (${STORAGE_SETUP_URL}) and paste the rules from storage.rules — or link a hosted GIF URL.`
    );
  }

  // 3. Keep already-small static images untouched
  if (
    rawDataUrl.length <= maxDataUrlChars &&
    (file.type === 'image/jpeg' || file.type === 'image/webp' || file.type === 'image/png')
  ) {
    return {
      dataUrl: rawDataUrl,
      originalKB,
      finalKB: Math.max(1, Math.round((rawDataUrl.length * 0.75) / 1024)),
      format: detectFileFormat(file),
      storageType: 'inline-db',
    };
  }

  // 4. Fallback optimization for large static JPG/PNG/WebP photos when Cloud Storage isn't enabled yet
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
          storageType: 'inline-db',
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
      storageType: 'inline-db',
    };
  }

  throw new Error(
    `Even after compression, "${file.name}" is too large for inline storage. Enable Firebase Storage in the Firebase Console (${STORAGE_SETUP_URL}) to upload full-resolution files directly.`
  );
}

export async function processUploadedMediaFile(
  file: File,
  options?: { inlineImage?: boolean }
): Promise<ProcessedMediaResult> {
  if (file.type.startsWith('image/') || /\.gif$/i.test(file.name)) {
    return processUploadedImage(
      file,
      options?.inlineImage ? INLINE_IMAGE_MAX_CHARS : DEFAULT_IMAGE_MAX_CHARS
    );
  }

  const folder = file.type.startsWith('video/') ? 'videos' : 'audio';
  const originalKB = Math.max(1, Math.round(file.size / 1024));

  // Try real Firebase Cloud Storage first for videos & audio
  const cloudUrl = await tryUploadToCloudStorage(file, folder);
  if (cloudUrl) {
    return {
      dataUrl: cloudUrl,
      originalKB,
      finalKB: originalKB,
      format: detectFileFormat(file),
      storageType: 'cloud-storage',
    };
  }

  if (file.size > MAX_SMALL_AV_BYTES) {
    throw new Error(
      `This ${folder === 'videos' ? 'video' : 'audio'} file is ${originalKB} KB. Enable Firebase Storage in the Firebase Console (${STORAGE_SETUP_URL}) to upload large files directly, or paste a hosted link.`
    );
  }

  const dataUrl = await readFileAsDataUrlRaw(file);
  return {
    dataUrl,
    originalKB,
    finalKB: originalKB,
    format: detectFileFormat(file),
    storageType: 'inline-db',
  };
}

export function titleFromFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
