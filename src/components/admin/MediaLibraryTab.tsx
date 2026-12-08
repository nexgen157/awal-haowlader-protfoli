import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  FolderOpen,
  Loader2,
  Search,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import type { EditablePortfolioContent } from '@/context/PortfolioContentContext';
import type { MediaLibraryItem } from '@/types/portfolio';

interface MediaLibraryTabProps {
  token: string;
  draft: EditablePortfolioContent;
  onSelectForSlot?: (url: string) => void;
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';
const FOLDERS = ['all', 'logos', 'portraits', 'institution', 'banners', 'general'] as const;

export function MediaLibraryTab({ token, draft }: MediaLibraryTabProps) {
  const [items, setItems] = useState<MediaLibraryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [folderFilter, setFolderFilter] = useState<string>('all');
  const [uploadFolder, setUploadFolder] = useState<string>('general');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [warningItem, setWarningItem] = useState<MediaLibraryItem | null>(null);
  const [error, setError] = useState('');

  const fetchMedia = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/media`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as { success?: boolean; items?: MediaLibraryItem[] };
      if (data.success && Array.isArray(data.items)) {
        setItems(data.items);
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchMedia();
  }, [fetchMedia]);

  const handleFilesUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError('');

    try {
      for (const file of Array.from(files)) {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result ?? ''));
          reader.onerror = () => reject(new Error('Failed to read file'));
          reader.readAsDataURL(file);
        });

        const res = await fetch(`${API_BASE_URL}/api/admin/media/upload`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: file.name,
            dataUrl,
            folder: uploadFolder,
            category: uploadFolder,
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          setError(data.message ?? `Failed to upload ${file.name}`);
        }
      }
      await fetchMedia();
    } catch {
      setError('Upload failed. Please check file size (max 5 MB) and format.');
    } finally {
      setUploading(false);
    }
  };

  const getUsagePlaces = (url: string): string[] => {
    const places: string[] = [];
    if (draft.visualSettings.logo.headerLogoSrc === url) places.push('Header Logo');
    if (draft.visualSettings.logo.footerLogoSrc === url) places.push('Footer Logo');
    if (draft.personalInfo.heroPortraitSrc === url) places.push('Hero Portrait');
    if (draft.personalInfo.aboutPortraitSrc === url) places.push('About Portrait');
    draft.institutionSlots.forEach((slot, idx) => {
      if (slot.imageSrc === url) places.push(`Institution Slot ${idx + 1}`);
    });
    return places;
  };

  const handleDelete = async (item: MediaLibraryItem, force = false) => {
    const res = await fetch(
      `${API_BASE_URL}/api/admin/media/${item.id}${force ? '?force=true' : ''}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    if (res.status === 409) {
      setWarningItem(item);
      return;
    }
    if (res.ok) {
      setWarningItem(null);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    }
  };

  const handleCopyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const filtered = items.filter((item) => {
    const matchesFolder = folderFilter === 'all' || item.folder === folderFilter;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Drag & Drop Upload Box */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFilesUpload(e.dataTransfer.files);
        }}
        className="flex flex-col items-center justify-center border-2 border-dashed border-[#3987FF]/45 bg-[#0B1D36]/75 p-8 text-center"
      >
        <UploadCloud className="h-9 w-9 text-[#3987FF]" aria-hidden="true" />
        <p className="mt-3 text-sm font-medium text-white">
          Drag &amp; drop images here, or browse to upload multiple files
        </p>
        <p className="mt-1 text-xs text-[#AAB7C8]">
          Supports PNG, JPG, JPEG, WEBP, SVG (max 5 MB per file)
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <select
            value={uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value)}
            aria-label="Target folder"
            className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-2 text-xs text-white"
          >
            {FOLDERS.filter((f) => f !== 'all').map((f) => (
              <option key={f} value={f}>
                Folder: {f}
              </option>
            ))}
          </select>

          <label className="inline-flex cursor-pointer items-center gap-2 bg-[#3987FF] px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#153E75]">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <UploadCloud className="h-4 w-4" />
            )}
            <span>{uploading ? 'Uploading...' : 'Select Images'}</span>
            <input
              type="file"
              multiple
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              className="hidden"
              onChange={(e) => handleFilesUpload(e.target.files)}
            />
          </label>
        </div>

        {error && <p className="mt-3 text-xs text-rose-300">{error}</p>}
      </div>

      {/* Search & Folder Filters */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {FOLDERS.map((folder) => (
            <button
              key={folder}
              type="button"
              onClick={() => setFolderFilter(folder)}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] ${
                folderFilter === folder
                  ? 'border-[#3987FF] bg-[#3987FF] text-white'
                  : 'border-[#AAB7C8]/20 text-[#AAB7C8] hover:text-white'
              }`}
            >
              <FolderOpen className="h-3 w-3" />
              <span>{folder}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#AAB7C8]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search media..."
            className="w-full border border-[#AAB7C8]/25 bg-[#0B1D36] py-2 pl-9 pr-3 text-sm text-white placeholder-[#AAB7C8]/50 focus:border-[#3987FF] focus:outline-none"
          />
        </div>
      </div>

      {/* In-Use Warning Modal */}
      {warningItem && (
        <div className="flex flex-col justify-between gap-4 border border-amber-400/50 bg-amber-500/10 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3 text-xs text-amber-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <div>
              <p className="font-semibold">
                &ldquo;{warningItem.name}&rdquo; is currently used on the live website.
              </p>
              <p className="mt-1 text-amber-200/80">
                Deleting it will break the image where it is referenced unless replaced.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setWarningItem(null)}
              className="border border-[#AAB7C8]/30 px-3 py-1.5 text-xs text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => handleDelete(warningItem, true)}
              className="bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Force Delete
            </button>
          </div>
        </div>
      )}

      {/* Media Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12 text-sm text-[#AAB7C8]">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading Media Library...
        </div>
      ) : filtered.length === 0 ? (
        <div className="border border-[#AAB7C8]/15 bg-[#0B1D36]/50 p-10 text-center text-sm text-[#AAB7C8]">
          No uploaded media found. Upload images above to manage them here.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => {
            const usedIn = getUsagePlaces(item.url);
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-[#AAB7C8]/18 bg-[#0B1D36]/80 p-3"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden border border-[#AAB7C8]/15 bg-[#071426]">
                    <img
                      src={item.url}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="mt-2.5 truncate text-sm font-medium text-white">{item.name}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#AAB7C8]">
                    {item.folder} · {(item.sizeBytes / 1024).toFixed(1)} KB
                    {item.width && item.height ? ` · ${item.width}×${item.height}` : ''}
                  </p>
                  {usedIn.length > 0 && (
                    <p className="mt-1.5 font-mono text-[10px] text-[#3987FF]">
                      Used in: {usedIn.join(', ')}
                    </p>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#AAB7C8]/12 pt-3">
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(item.id, item.url)}
                    className="inline-flex items-center gap-1 border border-[#AAB7C8]/25 px-2.5 py-1 text-xs text-[#EAF3FF] hover:border-[#3987FF]"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-300" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item, false)}
                    aria-label={`Delete ${item.name}`}
                    className="border border-rose-400/35 p-1.5 text-rose-200 hover:bg-rose-500/15"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
