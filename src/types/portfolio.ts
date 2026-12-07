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
