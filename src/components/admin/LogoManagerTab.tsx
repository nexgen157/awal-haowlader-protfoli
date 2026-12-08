import { Eye, EyeOff, RotateCcw, Upload } from 'lucide-react';
import type { EditablePortfolioContent } from '@/context/PortfolioContentContext';

interface LogoManagerTabProps {
  draft: EditablePortfolioContent;
  token: string;
  onUpdateDraft: (updater: (prev: EditablePortfolioContent) => EditablePortfolioContent) => void;
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export function LogoManagerTab({ draft, token, onUpdateDraft }: LogoManagerTabProps) {
  const { logo } = draft.visualSettings;

  const handleLogoUpload = async (target: 'header' | 'footer', file: File | undefined) => {
    if (!file) return;
    const dataUrl = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ''));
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
        folder: 'logos',
        category: 'logos',
      }),
    });
    const data = (await res.json()) as { success?: boolean; item?: { url: string } };
    if (res.ok && data.success && data.item) {
      const uploadedUrl = data.item.url;
      onUpdateDraft((prev) => ({
        ...prev,
        visualSettings: {
          ...prev.visualSettings,
          logo: {
            ...prev.visualSettings.logo,
            previousLogoSrc:
              target === 'header'
                ? prev.visualSettings.logo.headerLogoSrc
                : prev.visualSettings.logo.footerLogoSrc,
            ...(target === 'header'
              ? { headerLogoSrc: uploadedUrl }
              : { footerLogoSrc: uploadedUrl }),
          },
        },
      }));
    }
  };

  const handleRestorePrevious = () => {
    if (!logo.previousLogoSrc) return;
    onUpdateDraft((prev) => ({
      ...prev,
      visualSettings: {
        ...prev.visualSettings,
        logo: {
          ...prev.visualSettings.logo,
          headerLogoSrc: prev.visualSettings.logo.previousLogoSrc ?? prev.visualSettings.logo.headerLogoSrc,
          footerLogoSrc: prev.visualSettings.logo.previousLogoSrc ?? prev.visualSettings.logo.footerLogoSrc,
        },
      },
    }));
  };

  const updateSize = (
    target: 'headerSize' | 'footerSize',
    device: 'desktop' | 'tablet' | 'mobile',
    dim: 'width' | 'height',
    value: number
  ) => {
    onUpdateDraft((prev) => ({
      ...prev,
      visualSettings: {
        ...prev.visualSettings,
        logo: {
          ...prev.visualSettings.logo,
          [target]: {
            ...prev.visualSettings.logo[target],
            [device]: {
              ...prev.visualSettings.logo[target][device],
              [dim]: value,
            },
          },
        },
      },
    }));
  };

  return (
    <div className="space-y-6">
      {/* Live Preview */}
      <div className="grid grid-cols-1 gap-4 border border-[#AAB7C8]/18 bg-[#0B1D36]/80 p-6 md:grid-cols-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#3987FF]">
            Header Logo Live Preview (Dark Navy)
          </p>
          <div className="mt-3 flex h-28 items-center justify-center border border-[#AAB7C8]/15 bg-[#071426] p-4">
            {logo.headerVisible ? (
              <span
                style={{
                  width: `${logo.headerSize.desktop.width}px`,
                  height: `${logo.headerSize.desktop.height}px`,
                }}
                className="inline-flex items-center justify-center border border-[#3987FF]/40 bg-white px-1.5 py-1"
              >
                <img
                  src={logo.headerLogoSrc}
                  alt="Header Logo Preview"
                  className={`h-full w-full ${
                    logo.objectFit === 'cover' ? 'object-cover' : 'object-contain'
                  }`}
                />
              </span>
            ) : (
              <span className="text-xs text-[#AAB7C8]">Header Logo Hidden</span>
            )}
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#3987FF]">
            Footer Logo Live Preview
          </p>
          <div className="mt-3 flex h-28 items-center justify-center border border-[#AAB7C8]/15 bg-[#050E1C] p-4">
            {logo.footerVisible ? (
              <span
                style={{
                  width: `${logo.footerSize.desktop.width}px`,
                  height: `${logo.footerSize.desktop.height}px`,
                }}
                className="inline-flex items-center justify-center border border-[#3987FF]/40 bg-white px-1.5 py-1"
              >
                <img
                  src={logo.footerLogoSrc}
                  alt="Footer Logo Preview"
                  className={`h-full w-full ${
                    logo.objectFit === 'cover' ? 'object-cover' : 'object-contain'
                  }`}
                />
              </span>
            ) : (
              <span className="text-xs text-[#AAB7C8]">Footer Logo Hidden</span>
            )}
          </div>
        </div>
      </div>

      {/* Upload & Visibility Controls */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {(['header', 'footer'] as const).map((target) => {
          const isHeader = target === 'header';
          const visible = isHeader ? logo.headerVisible : logo.footerVisible;
          const sizeKey = isHeader ? 'headerSize' : 'footerSize';

          return (
            <div key={target} className="border border-[#AAB7C8]/18 bg-[#0B1D36]/75 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#AAB7C8]/15 pb-4">
                <h3 className="text-base font-semibold capitalize text-white">
                  {target} Logo Settings
                </h3>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateDraft((prev) => ({
                        ...prev,
                        visualSettings: {
                          ...prev.visualSettings,
                          logo: {
                            ...prev.visualSettings.logo,
                            ...(isHeader
                              ? { headerVisible: !prev.visualSettings.logo.headerVisible }
                              : { footerVisible: !prev.visualSettings.logo.footerVisible }),
                          },
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 border border-[#AAB7C8]/25 px-3 py-1.5 text-xs text-[#EAF3FF] hover:border-[#3987FF]"
                  >
                    {visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    <span>{visible ? 'Visible' : 'Hidden'}</span>
                  </button>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 bg-[#3987FF] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#153E75]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      className="hidden"
                      onChange={(e) => handleLogoUpload(target, e.target.files?.[0])}
                    />
                  </label>
                </div>
              </div>

              {/* Responsive Size Sliders */}
              <div className="mt-5 space-y-4">
                {(['desktop', 'tablet', 'mobile'] as const).map((device) => (
                  <div key={device} className="border border-[#AAB7C8]/12 bg-[#071426]/65 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#3987FF]">
                      {device} Dimensions
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-[#AAB7C8]">
                          Width ({logo[sizeKey][device].width}px)
                        </label>
                        <input
                          type="range"
                          min={28}
                          max={220}
                          value={logo[sizeKey][device].width}
                          onChange={(e) =>
                            updateSize(sizeKey, device, 'width', Number(e.target.value))
                          }
                          className="w-full accent-[#3987FF]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#AAB7C8]">
                          Height ({logo[sizeKey][device].height}px)
                        </label>
                        <input
                          type="range"
                          min={24}
                          max={120}
                          value={logo[sizeKey][device].height}
                          onChange={(e) =>
                            updateSize(sizeKey, device, 'height', Number(e.target.value))
                          }
                          className="w-full accent-[#3987FF]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Logo Alignment, Fit & Restore */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-[#AAB7C8]/18 bg-[#0B1D36]/75 p-5">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="mr-2 font-mono text-[10px] uppercase text-[#AAB7C8]">
              Alignment:
            </label>
            <select
              value={logo.alignment}
              onChange={(e) =>
                onUpdateDraft((prev) => ({
                  ...prev,
                  visualSettings: {
                    ...prev.visualSettings,
                    logo: {
                      ...prev.visualSettings.logo,
                      alignment: e.target.value as 'left' | 'center' | 'right',
                    },
                  },
                }))
              }
              className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-1.5 text-xs text-white"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>

          <div>
            <label className="mr-2 font-mono text-[10px] uppercase text-[#AAB7C8]">Fit:</label>
            <select
              value={logo.objectFit}
              onChange={(e) =>
                onUpdateDraft((prev) => ({
                  ...prev,
                  visualSettings: {
                    ...prev.visualSettings,
                    logo: {
                      ...prev.visualSettings.logo,
                      objectFit: e.target.value as 'contain' | 'cover',
                    },
                  },
                }))
              }
              className="border border-[#AAB7C8]/25 bg-[#071426] px-3 py-1.5 text-xs text-white"
            >
              <option value="contain">Contain</option>
              <option value="cover">Cover</option>
            </select>
          </div>
        </div>

        {logo.previousLogoSrc && (
          <button
            type="button"
            onClick={handleRestorePrevious}
            className="inline-flex items-center gap-1.5 border border-[#AAB7C8]/25 px-4 py-2 text-xs text-[#EAF3FF] hover:border-[#3987FF]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restore Previous Logo</span>
          </button>
        )}
      </div>
    </div>
  );
}
