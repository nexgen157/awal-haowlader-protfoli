import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'awal-portfolio-data')
  : path.resolve(__dirname, '..', 'data');
const CONTENT_FILE = path.join(DATA_DIR, 'portfolio-content.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

export interface StoredInquiry {
  id: string;
  referenceId: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  emailDelivered: boolean;
  status: 'new' | 'read' | 'replied';
  createdAt: string;
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readPortfolioContent(): Promise<Record<string, unknown> | null> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, 'utf-8');
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function writePortfolioContent(content: Record<string, unknown>): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(CONTENT_FILE, JSON.stringify(content, null, 2), 'utf-8');
}

export async function readInquiries(): Promise<StoredInquiry[]> {
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch {
    return [];
  }
}

export async function appendInquiry(inquiry: StoredInquiry): Promise<void> {
  await ensureDataDir();
  const existing = await readInquiries();
  existing.unshift(inquiry);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

export async function updateInquiryStatus(
  id: string,
  status: StoredInquiry['status']
): Promise<StoredInquiry | null> {
  const existing = await readInquiries();
  const target = existing.find((item) => item.id === id);
  if (!target) return null;
  target.status = status;
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  return target;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const existing = await readInquiries();
  const filtered = existing.filter((item) => item.id !== id);
  if (filtered.length === existing.length) return false;
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
  return true;
}
