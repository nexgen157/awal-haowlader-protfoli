import { useState } from 'react';
import { Image as ImageIcon, Palette, Pencil } from 'lucide-react';
import { ImageEditorModal } from '@/components/admin/ImageEditorModal';
import {
  DEFAULT_IMAGE_STYLE,
  DEFAULT_VISUAL_SETTINGS,
  type EditablePortfolioContent,
} from '@/context/PortfolioContentContext';
import type { ImageVisualStyle } from '@/types/portfolio';

interface VisualManagerTabProps {
  draft: EditablePortfolioContent;
  token: string;
  onUpdateDraft: (updater: (prev: EditablePortfolioContent) => EditablePortfolioContent) => void;
}

interface EditorTarget {
  key: string;
  title: string;
  src: string | null;
  folder: string;
  category: string;
}

export function VisualManagerTab({ draft, token, onUpdateDraft }: VisualManagerTabProps) {
  const [editorTarget, setEditorTarget] = useState<EditorTarget | null>(null);

  const slots: EditorTarget[] = [
    {
      key: 'heroPortrait',
      title: 'Hero Section Portrait',
      src: draft.personalInfo.heroPortraitSrc,
      folder: 'portraits',
      category: 'portraits',
    },
    {
      key: 'aboutPortrait',
      title: 'About Section Portrait',
      src: draft.personalInfo.aboutPortraitSrc,
      folder: 'portraits',
      category: 'portraits',
    },
    ...draft.institutionSlots.map((slot, idx) => ({
      key: `institution-${idx}`,
      title: `Institution Gallery: ${slot.label}`,
      src: slot.imageSrc,
      folder: 'institution',
      category: 'institution',
    })),
  ];

  const handleSaveEditedImage = (result: { url: string; style: ImageVisualStyle }) => {
    if (!editorTarget) return;
    const { key } = editorTarget;

    onUpdateDraft((prev) => {
      const nextImageStyles = {
        ...prev.visualSettings.imageStyles,
        [key]: result.style,
      };

      if (key === 'heroPortrait') {
        return {
          ...prev,
          personalInfo: { ...prev.personalInfo, heroPortraitSrc: result.url },
          visualSettings: { ...prev.visualSettings, imageStyles: nextImageStyles },
        };
      }
      if (key === 'aboutPortrait') {
        return {
          ...prev,
          personalInfo: { ...prev.personalInfo, aboutPortraitSrc: result.url },
          visualSettings: { ...prev.visualSettings, imageStyles: nextImageStyles },
        };
      }
      if (key.startsWith('institution-')) {
        const idx = Number.parseInt(key.replace('institution-', ''), 10);
        const nextSlots = [...prev.institutionSlots];
        if (nextSlots[idx]) {
          nextSlots[idx] = { ...nextSlots[idx], imageSrc: result.url };
        }
        return {
          ...prev,
          institutionSlots: nextSlots,
          visualSettings: { ...prev.visualSettings, imageStyles: nextImageStyles },
        };
      }
      return prev;
    });
  };

  return (
    <div className="space-y-8">
      {/* Website Media Manager */}
      <div className="border border-[#AAB7C8]/18 bg-[#0B1D36]/75 p-6">
        <div className="flex items-center gap-2.5 border-b border-[#AAB7C8]/15 pb-4">
          <ImageIcon className="h-5 w-5 text-[#3987FF]" />
          <div>
            <h2 className="text-lg font-semibold text-white">Website Media Manager</h2>
            <p className="text-xs text-[#AAB7C8]">
              Click Edit Image on any slot to upload, replace, crop, resize, rotate, or adjust fit.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slots.map((slot) => {
            const style = draft.visualSettings.imageStyles[slot.key] ?? DEFAULT_IMAGE_STYLE;
            return (
              <div
                key={slot.key}
                className="flex flex-col justify-between border border-[#AAB7C8]/15 bg-[#071426]/80 p-4"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden border border-[#AAB7C8]/15 bg-[#0B1D36]">
                    {slot.src ? (
                      <img
                        src={slot.src}
                        alt={slot.title}
                        style={{
                          objectFit: style.objectFit,
                          borderRadius: `${style.borderRadius}px`,
                          objectPosition: `${style.positionX}% ${style.positionY}%`,
                        }}
                        className="h-full w-full"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-[#AAB7C8]">
                        No Image Set (Placeholder Active)
                      </div>
                    )}
                  </div>

                  <h3 className="mt-3 text-sm font-semibold text-white">{slot.title}</h3>
                  <p className="mt-1 font-mono text-[10px] text-[#AAB7C8]">
                    Fit: {style.objectFit} · Radius: {style.borderRadius}px
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setEditorTarget(slot)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-[#3987FF]/55 bg-[#153E75]/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#3987FF]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit Image</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Brand Color & Theme Controls */}
      <div className="border border-[#AAB7C8]/18 bg-[#0B1D36]/75 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#AAB7C8]/15 pb-4">
          <div className="flex items-center gap-2.5">
            <Palette className="h-5 w-5 text-[#3987FF]" />
            <div>
              <h2 className="text-lg font-semibold text-white">Brand Colors</h2>
              <p className="text-xs text-[#AAB7C8]">
                Customize the core palette variables used across the website.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onUpdateDraft((prev) => ({
                ...prev,
                visualSettings: {
                  ...prev.visualSettings,
                  themeColors: DEFAULT_VISUAL_SETTINGS.themeColors,
                },
              }))
            }
            className="border border-[#AAB7C8]/25 px-3 py-1.5 text-xs text-[#AAB7C8] hover:text-white"
          >
            Reset Colors
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              ['midnight', 'Deep Midnight Navy'],
              ['royal', 'Royal Blue'],
              ['electric', 'Electric Blue Accent'],
              ['ice', 'Soft Ice Blue'],
            ] as const
          ).map(([key, label]) => (
            <div
              key={key}
              className="flex items-center justify-between border border-[#AAB7C8]/15 bg-[#071426] p-3.5"
            >
              <div>
                <p className="text-xs font-medium text-white">{label}</p>
                <p className="font-mono text-[11px] uppercase text-[#AAB7C8]">
                  {draft.visualSettings.themeColors[key]}
                </p>
              </div>
              <input
                type="color"
                aria-label={label}
                value={draft.visualSettings.themeColors[key]}
                onChange={(e) =>
                  onUpdateDraft((prev) => ({
                    ...prev,
                    visualSettings: {
                      ...prev.visualSettings,
                      themeColors: {
                        ...prev.visualSettings.themeColors,
                        [key]: e.target.value,
                      },
                    },
                  }))
                }
                className="h-9 w-12 cursor-pointer border border-[#AAB7C8]/25 bg-transparent"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Image Editor Modal */}
      {editorTarget && (
        <ImageEditorModal
          isOpen={Boolean(editorTarget)}
          title={editorTarget.title}
          initialSrc={editorTarget.src}
          initialStyle={
            draft.visualSettings.imageStyles[editorTarget.key] ?? DEFAULT_IMAGE_STYLE
          }
          folder={editorTarget.folder}
          category={editorTarget.category}
          token={token}
          onClose={() => setEditorTarget(null)}
          onSave={handleSaveEditedImage}
        />
      )}
    </div>
  );
}
