import { useEffect, useRef, useState } from 'react';
import {
  FlipHorizontal,
  FlipVertical,
  Loader2,
  RotateCcw,
  RotateCw,
  Save,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ImageVisualStyle } from '@/types/portfolio';

interface ImageEditorModalProps {
  isOpen: boolean;
  title: string;
  initialSrc: string | null;
  initialStyle: ImageVisualStyle;
  folder?: string;
  category?: string;
  token: string;
  onClose: () => void;
  onSave: (result: { url: string; style: ImageVisualStyle }) => void;
}

type AspectOption = 'custom' | '1:1' | '4:3' | '16:9' | '3:2';

const ASPECT_RATIOS: Record<Exclude<AspectOption, 'custom'>, number> = {
  '1:1': 1,
  '4:3': 4 / 3,
  '16:9': 16 / 9,
  '3:2': 3 / 2,
};

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export function ImageEditorModal({
  isOpen,
  title,
  initialSrc,
  initialStyle,
  folder = 'general',
  category = 'general',
  token,
  onClose,
  onSave,
}: ImageEditorModalProps) {
  const [sourceUrl, setSourceUrl] = useState<string>(initialSrc ?? '');
  const [fileName, setFileName] = useState<string>('edited-image.png');
  const [aspect, setAspect] = useState<AspectOption>('custom');
  const [width, setWidth] = useState<number>(800);
  const [height, setHeight] = useState<number>(600);
  const [rotate, setRotate] = useState<number>(0);
  const [flipX, setFlipX] = useState<boolean>(false);
  const [flipY, setFlipY] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(initialStyle.zoom);
  const [posX, setPosX] = useState<number>(initialStyle.positionX);
  const [posY, setPosY] = useState<number>(initialStyle.positionY);
  const [objectFit, setObjectFit] = useState<ImageVisualStyle['objectFit']>(initialStyle.objectFit);
  const [borderRadius, setBorderRadius] = useState<number>(initialStyle.borderRadius);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [hasTransformChanges, setHasTransformChanges] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSourceUrl(initialSrc ?? '');
    setZoom(initialStyle.zoom);
    setPosX(initialStyle.positionX);
    setPosY(initialStyle.positionY);
    setObjectFit(initialStyle.objectFit);
    setBorderRadius(initialStyle.borderRadius);
    setRotate(0);
    setFlipX(false);
    setFlipY(false);
    setHasTransformChanges(false);
    setError('');
  }, [isOpen, initialSrc, initialStyle]);

  useEffect(() => {
    if (!isOpen || !sourceUrl) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loadedImageRef.current = img;
      if (aspect === 'custom') {
        setWidth(img.naturalWidth || 800);
        setHeight(img.naturalHeight || 600);
      }
      drawPreview(img);
    };
    img.src = sourceUrl;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceUrl, isOpen]);

  const drawPreview = (imgInput?: HTMLImageElement | null) => {
    const img = imgInput ?? loadedImageRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const targetW = Math.max(64, Math.min(1600, width));
    const targetH = Math.max(64, Math.min(1600, height));
    canvas.width = targetW;
    canvas.height = targetH;

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.save();
    ctx.translate(targetW / 2, targetH / 2);
    ctx.rotate((rotate * Math.PI) / 180);
    ctx.scale((flipX ? -1 : 1) * zoom, (flipY ? -1 : 1) * zoom);

    const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
    const canvasRatio = targetW / Math.max(1, targetH);
    let drawW = targetW;
    let drawH = targetH;

    if (objectFit === 'contain') {
      if (imgRatio > canvasRatio) {
        drawW = targetW;
        drawH = targetW / imgRatio;
      } else {
        drawH = targetH;
        drawW = targetH * imgRatio;
      }
    } else if (objectFit === 'cover') {
      if (imgRatio > canvasRatio) {
        drawH = targetH;
        drawW = targetH * imgRatio;
      } else {
        drawW = targetW;
        drawH = targetW / imgRatio;
      }
    }

    const offsetX = ((posX - 50) / 100) * (targetW * 0.4);
    const offsetY = ((posY - 50) / 100) * (targetH * 0.4);
    ctx.drawImage(img, -drawW / 2 + offsetX, -drawH / 2 + offsetY, drawW, drawH);
    ctx.restore();
  };

  useEffect(() => {
    if (isOpen) drawPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height, rotate, flipX, flipY, zoom, posX, posY, objectFit, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    setHasTransformChanges(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSourceUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAspectSelect = (nextAspect: AspectOption) => {
    setAspect(nextAspect);
    setHasTransformChanges(true);
    if (nextAspect !== 'custom') {
      const ratio = ASPECT_RATIOS[nextAspect];
      setHeight(Math.round(width / ratio));
    }
  };

  const handleReset = () => {
    setSourceUrl(initialSrc ?? '');
    setRotate(0);
    setFlipX(false);
    setFlipY(false);
    setZoom(1);
    setPosX(50);
    setPosY(15);
    setObjectFit('cover');
    setBorderRadius(0);
    setHasTransformChanges(false);
  };

  const handleSave = async () => {
    setError('');
    const nextStyle: ImageVisualStyle = {
      objectFit,
      borderRadius,
      zoom,
      positionX: posX,
      positionY: posY,
    };

    if (!sourceUrl) {
      setError('Please select or upload an image first.');
      return;
    }

    // If only style/position changed on an existing URL, save directly without re-uploading
    if (!hasTransformChanges && !sourceUrl.startsWith('data:')) {
      onSave({ url: sourceUrl, style: nextStyle });
      onClose();
      return;
    }

    setSaving(true);
    try {
      const canvas = canvasRef.current;
      const dataUrl = canvas ? canvas.toDataURL('image/webp', 0.86) : sourceUrl;

      const res = await fetch(`${API_BASE_URL}/api/admin/media/upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: fileName,
          dataUrl,
          folder,
          category,
          width,
          height,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        item?: { url: string };
        message?: string;
      };
      if (!res.ok || !data.success || !data.item) {
        setError(data.message ?? 'Failed to upload edited image.');
        return;
      }

      onSave({ url: data.item.url, style: nextStyle });
      onClose();
    } catch {
      setError('Network error while saving image.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Edit ${title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#3987FF]/40 bg-[#071426] text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#AAB7C8]/15 px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3987FF]">
              Image Editor
            </p>
            <h2 className="text-lg font-semibold">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="border border-[#AAB7C8]/25 p-2 text-[#AAB7C8] hover:border-[#3987FF] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
          {/* Canvas Preview */}
          <div className="flex flex-col items-center justify-center border border-[#AAB7C8]/15 bg-[#0B1D36] p-4 lg:col-span-7">
            {sourceUrl ? (
              <canvas
                ref={canvasRef}
                style={{ borderRadius: `${borderRadius}px` }}
                className="max-h-[420px] max-w-full border border-[#AAB7C8]/20 bg-white/5 object-contain"
              />
            ) : (
              <p className="text-sm text-[#AAB7C8]">Upload an image to preview and edit.</p>
            )}

            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 border border-[#3987FF]/55 bg-[#153E75]/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-[#3987FF]">
              <Upload className="h-3.5 w-3.5" />
              <span>Upload / Replace Image</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                className="hidden"
                onChange={(e) => handleFileChange(e.target.files?.[0])}
              />
            </label>
          </div>

          {/* Controls */}
          <div className="space-y-4 lg:col-span-5">
            {/* Aspect Ratio */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB7C8]">
                Aspect Ratio
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(['custom', '1:1', '4:3', '16:9', '3:2'] as AspectOption[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAspectSelect(opt)}
                    className={`border px-3 py-1 text-xs uppercase ${
                      aspect === opt
                        ? 'border-[#3987FF] bg-[#3987FF] text-white'
                        : 'border-[#AAB7C8]/25 text-[#AAB7C8]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Dimensions */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] uppercase text-[#AAB7C8]">
                  Width (px)
                </label>
                <input
                  type="number"
                  min={64}
                  max={1600}
                  value={width}
                  onChange={(e) => {
                    setWidth(Number(e.target.value) || 64);
                    setHasTransformChanges(true);
                  }}
                  className="mt-1 w-full border border-[#AAB7C8]/25 bg-[#0B1D36] px-3 py-1.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-[#AAB7C8]">
                  Height (px)
                </label>
                <input
                  type="number"
                  min={64}
                  max={1600}
                  value={height}
                  onChange={(e) => {
                    setHeight(Number(e.target.value) || 64);
                    setHasTransformChanges(true);
                  }}
                  className="mt-1 w-full border border-[#AAB7C8]/25 bg-[#0B1D36] px-3 py-1.5 text-sm text-white"
                />
              </div>
            </div>

            {/* Rotate & Flip */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setRotate((r) => r - 90);
                  setHasTransformChanges(true);
                }}
                className="inline-flex items-center gap-1 border border-[#AAB7C8]/25 px-3 py-1.5 text-xs hover:border-[#3987FF]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> -90°
              </button>
              <button
                type="button"
                onClick={() => {
                  setRotate((r) => r + 90);
                  setHasTransformChanges(true);
                }}
                className="inline-flex items-center gap-1 border border-[#AAB7C8]/25 px-3 py-1.5 text-xs hover:border-[#3987FF]"
              >
                <RotateCw className="h-3.5 w-3.5" /> +90°
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipX((f) => !f);
                  setHasTransformChanges(true);
                }}
                className="inline-flex items-center gap-1 border border-[#AAB7C8]/25 px-3 py-1.5 text-xs hover:border-[#3987FF]"
              >
                <FlipHorizontal className="h-3.5 w-3.5" /> Flip H
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipY((f) => !f);
                  setHasTransformChanges(true);
                }}
                className="inline-flex items-center gap-1 border border-[#AAB7C8]/25 px-3 py-1.5 text-xs hover:border-[#3987FF]"
              >
                <FlipVertical className="h-3.5 w-3.5" /> Flip V
              </button>
            </div>

            {/* Zoom */}
            <div>
              <div className="flex items-center justify-between text-xs text-[#AAB7C8]">
                <span className="inline-flex items-center gap-1">
                  <ZoomOut className="h-3.5 w-3.5" /> Zoom ({zoom.toFixed(2)}x)
                </span>
                <ZoomIn className="h-3.5 w-3.5" />
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.05}
                value={zoom}
                onChange={(e) => {
                  setZoom(Number(e.target.value));
                  setHasTransformChanges(true);
                }}
                className="mt-1 w-full accent-[#3987FF]"
              />
            </div>

            {/* Position X / Y */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#AAB7C8]">Pos X ({posX}%)</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={posX}
                  onChange={(e) => setPosX(Number(e.target.value))}
                  className="w-full accent-[#3987FF]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#AAB7C8]">Pos Y ({posY}%)</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={posY}
                  onChange={(e) => setPosY(Number(e.target.value))}
                  className="w-full accent-[#3987FF]"
                />
              </div>
            </div>

            {/* Fit & Border Radius */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] uppercase text-[#AAB7C8]">
                  Image Fit
                </label>
                <select
                  value={objectFit}
                  onChange={(e) =>
                    setObjectFit(e.target.value as ImageVisualStyle['objectFit'])
                  }
                  className="mt-1 w-full border border-[#AAB7C8]/25 bg-[#0B1D36] px-2.5 py-1.5 text-sm text-white"
                >
                  <option value="cover">Cover</option>
                  <option value="contain">Contain</option>
                  <option value="fill">Fill</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-[#AAB7C8]">
                  Radius ({borderRadius}px)
                </label>
                <input
                  type="range"
                  min={0}
                  max={48}
                  value={borderRadius}
                  onChange={(e) => setBorderRadius(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#3987FF]"
                />
              </div>
            </div>

            {error && <p className="text-xs text-rose-300">{error}</p>}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#AAB7C8]/15 px-6 py-4">
          <button
            type="button"
            onClick={handleReset}
            className="border border-[#AAB7C8]/25 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#AAB7C8] hover:text-white"
          >
            Reset to Original
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#AAB7C8]/25 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#AAB7C8] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#3987FF] px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#153E75] disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
