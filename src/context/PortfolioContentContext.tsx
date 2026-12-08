import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  ABOUT_CONTENT,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  EXPERTISE_ITEMS,
  INSTITUTION_SHOWCASE_SLOTS,
  PERSONAL_INFO,
  TRAINING_PROGRAMS,
} from '@/data/portfolioData';
import type {
  EducationItem,
  ExperienceItem,
  ExpertiseItem,
  ImageVisualStyle,
  InstitutionShowcaseSlot,
  TrainingProgram,
  VisualSettings,
} from '@/types/portfolio';

export const DEFAULT_IMAGE_STYLE: ImageVisualStyle = {
  objectFit: 'cover',
  borderRadius: 0,
  zoom: 1,
  positionX: 50,
  positionY: 15,
};

export const DEFAULT_VISUAL_SETTINGS: VisualSettings = {
  logo: {
    headerLogoSrc: PERSONAL_INFO.brandLogoSrc,
    footerLogoSrc: PERSONAL_INFO.brandLogoSrc,
    previousLogoSrc: null,
    headerVisible: true,
    footerVisible: true,
    headerSize: {
      desktop: { width: 56, height: 40 },
      tablet: { width: 52, height: 38 },
      mobile: { width: 44, height: 34 },
    },
    footerSize: {
      desktop: { width: 64, height: 48 },
      tablet: { width: 58, height: 44 },
      mobile: { width: 52, height: 40 },
    },
    alignment: 'center',
    objectFit: 'contain',
  },
  themeColors: {
    midnight: '#071426',
    royal: '#153E75',
    electric: '#3987FF',
    ice: '#EAF3FF',
  },
  imageStyles: {},
};

export interface EditablePortfolioContent {
  personalInfo: typeof PERSONAL_INFO;
  aboutContent: typeof ABOUT_CONTENT;
  expertiseItems: ExpertiseItem[];
  experienceItems: ExperienceItem[];
  educationItems: EducationItem[];
  trainingPrograms: TrainingProgram[];
  institutionSlots: InstitutionShowcaseSlot[];
  visualSettings: VisualSettings;
}

export const DEFAULT_PORTFOLIO_CONTENT: EditablePortfolioContent = {
  personalInfo: PERSONAL_INFO,
  aboutContent: ABOUT_CONTENT,
  expertiseItems: EXPERTISE_ITEMS,
  experienceItems: EXPERIENCE_ITEMS,
  educationItems: EDUCATION_ITEMS,
  trainingPrograms: TRAINING_PROGRAMS,
  institutionSlots: INSTITUTION_SHOWCASE_SLOTS,
  visualSettings: DEFAULT_VISUAL_SETTINGS,
};

interface PortfolioContentContextValue {
  content: EditablePortfolioContent;
  refreshContent: () => Promise<void>;
}

const PortfolioContentContext = createContext<PortfolioContentContextValue>({
  content: DEFAULT_PORTFOLIO_CONTENT,
  refreshContent: async () => {},
});

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export function PortfolioContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<EditablePortfolioContent>(DEFAULT_PORTFOLIO_CONTENT);

  const refreshContent = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/content`, {
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) return;
      const data = (await response.json()) as {
        success?: boolean;
        content?: Partial<EditablePortfolioContent> | null;
      };
      if (data.success && data.content) {
        setContent({
          personalInfo: {
            ...DEFAULT_PORTFOLIO_CONTENT.personalInfo,
            ...(data.content.personalInfo ?? {}),
          },
          aboutContent: {
            ...DEFAULT_PORTFOLIO_CONTENT.aboutContent,
            ...(data.content.aboutContent ?? {}),
          },
          expertiseItems: data.content.expertiseItems ?? DEFAULT_PORTFOLIO_CONTENT.expertiseItems,
          experienceItems:
            data.content.experienceItems ?? DEFAULT_PORTFOLIO_CONTENT.experienceItems,
          educationItems: data.content.educationItems ?? DEFAULT_PORTFOLIO_CONTENT.educationItems,
          trainingPrograms:
            data.content.trainingPrograms ?? DEFAULT_PORTFOLIO_CONTENT.trainingPrograms,
          institutionSlots:
            data.content.institutionSlots ?? DEFAULT_PORTFOLIO_CONTENT.institutionSlots,
          visualSettings: {
            ...DEFAULT_VISUAL_SETTINGS,
            ...(data.content.visualSettings ?? {}),
            logo: {
              ...DEFAULT_VISUAL_SETTINGS.logo,
              ...(data.content.visualSettings?.logo ?? {}),
            },
            themeColors: {
              ...DEFAULT_VISUAL_SETTINGS.themeColors,
              ...(data.content.visualSettings?.themeColors ?? {}),
            },
            imageStyles: {
              ...DEFAULT_VISUAL_SETTINGS.imageStyles,
              ...(data.content.visualSettings?.imageStyles ?? {}),
            },
          },
        });
      }
    } catch {
      // Keep default static content when backend is offline
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  useEffect(() => {
    const root = document.documentElement;
    const { midnight, royal, electric, ice } = content.visualSettings.themeColors;
    root.style.setProperty('--color-midnight', midnight);
    root.style.setProperty('--color-royal', royal);
    root.style.setProperty('--color-electric', electric);
    root.style.setProperty('--color-ice', ice);
  }, [content.visualSettings.themeColors]);

  return (
    <PortfolioContentContext.Provider value={{ content, refreshContent }}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent(): PortfolioContentContextValue {
  return useContext(PortfolioContentContext);
}
