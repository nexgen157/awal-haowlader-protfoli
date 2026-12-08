export type NavSectionId =
  | 'home'
  | 'about'
  | 'expertise'
  | 'experience'
  | 'education'
  | 'training'
  | 'institution'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  index: string;
}

export interface ExpertiseItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  pillars: string[];
  outcome: string;
  iconKey: 'code' | 'megaphone' | 'briefcase' | 'monitor' | 'graduation';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  statusLabel: string;
  overview: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  index: string;
  level: string;
  institution: string;
  description: string;
  editableNote?: string;
}

export type TrainingCategory = 'all' | 'professional' | 'academic';

export interface TrainingProgram {
  id: string;
  code: string;
  title: string;
  durationOrLevel: string;
  category: Exclude<TrainingCategory, 'all'>;
  overview: string;
  focusAreas: string[];
}

export interface InstitutionShowcaseSlot {
  id: string;
  label: string;
  caption: string;
  aspect: string;
  imageSrc: string | null;
  imageAlt: string;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactApiResponse {
  success: boolean;
  delivered?: boolean;
  mode?: 'smtp' | 'validated-only';
  referenceId?: string;
  message: string;
  errors?: Record<string, string>;
}

export interface ResponsiveDimensions {
  desktop: { width: number; height: number };
  tablet: { width: number; height: number };
  mobile: { width: number; height: number };
}

export interface LogoSettings {
  headerLogoSrc: string;
  footerLogoSrc: string;
  previousLogoSrc: string | null;
  headerVisible: boolean;
  footerVisible: boolean;
  headerSize: ResponsiveDimensions;
  footerSize: ResponsiveDimensions;
  alignment: 'left' | 'center' | 'right';
  objectFit: 'contain' | 'cover';
}

export interface ImageVisualStyle {
  objectFit: 'cover' | 'contain' | 'fill';
  borderRadius: number;
  zoom: number;
  positionX: number;
  positionY: number;
}

export interface VisualSettings {
  logo: LogoSettings;
  themeColors: {
    midnight: string;
    royal: string;
    electric: string;
    ice: string;
  };
  imageStyles: Record<string, ImageVisualStyle>;
}

export interface MediaLibraryItem {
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
