import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'awal-portfolio-data')
  : path.resolve(__dirname, '..', 'data');
export const UPLOADS_DIR = process.env.VERCEL
  ? path.join('/tmp', 'awal-portfolio-uploads')
  : path.resolve(__dirname, '..', 'uploads');
const MEDIA_INDEX_FILE = path.join(DATA_DIR, 'media-library.json');

export interface MediaItem {
  id: string;
  name: string;
  filename: string;
  url: string;
  folder: string;
  category: string;
  mimeType: string;
  sizeBytes: number;
  width?: number;
  height?: number;
  createdAt: string;
}

const MIME_TO_EXT: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
};

async function ensureDirs(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

export async function readMediaLibrary(): Promise<MediaItem[]> {
  try {
    const raw = await fs.readFile(MEDIA_INDEX_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MediaItem[]) : [];
  } catch {
    return [];
  }
}

async function writeMediaLibrary(items: MediaItem[]): Promise<void> {
  await ensureDirs();
  await fs.writeFile(MEDIA_INDEX_FILE, JSON.stringify(items, null, 2), 'utf-8');
}

export async function saveUploadedMedia(params: {
  name: string;
  dataUrl: string;
  folder?: string;
  category?: string;
  width?: number;
  height?: number;
}): Promise<MediaItem> {
  await ensureDirs();

  const match = /^data:(image\/(?:png|jpeg|jpg|webp|svg\+xml));base64,([A-Za-z0-9+/=]+)$/.exec(
    params.dataUrl.trim()
  );
  if (!match) {
    throw new Error('Invalid image format. Supported: PNG, JPG, JPEG, WEBP, SVG.');
  }

  const mimeType = match[1];
  const base64Data = match[2];
  const buffer = Buffer.from(base64Data, 'base64');

  const maxBytes = 5 * 1024 * 1024; // 5 MB
  if (buffer.length === 0 || buffer.length > maxBytes) {
    throw new Error('Image size must be between 1 byte and 5 MB.');
  }

  const ext = MIME_TO_EXT[mimeType] ?? 'png';
  const safeBase = params.name
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 48) || 'media';
  const unique = crypto.randomBytes(4).toString('hex');
  const filename = `${safeBase}-${unique}.${ext}`;
  const filePath = path.join(UPLOADS_DIR, filename);

  await fs.writeFile(filePath, buffer);

  const item: MediaItem = {
    id: crypto.randomUUID(),
    name: params.name.trim() || filename,
    filename,
    url: `/uploads/${filename}`,
    folder: (params.folder ?? 'general').trim() || 'general',
    category: (params.category ?? 'general').trim() || 'general',
    mimeType,
    sizeBytes: buffer.length,
    width: params.width,
    height: params.height,
    createdAt: new Date().toISOString(),
  };

  const existing = await readMediaLibrary();
  existing.unshift(item);
  await writeMediaLibrary(existing);

  return item;
}

export async function removeMediaItem(id: string): Promise<MediaItem | null> {
  const existing = await readMediaLibrary();
  const target = existing.find((item) => item.id === id);
  if (!target) return null;

  const remaining = existing.filter((item) => item.id !== id);
  await writeMediaLibrary(remaining);

  try {
    await fs.unlink(path.join(UPLOADS_DIR, target.filename));
  } catch {
    // Ignore if file already removed
  }

  return target;
}
