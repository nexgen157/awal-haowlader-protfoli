import awalPortrait from '@/assets/awal-portrait.jpg';
import nexgenLogo from '@/assets/nexgen-logo.png';
import type {
  EducationItem,
  ExperienceItem,
  ExpertiseItem,
  InstitutionShowcaseSlot,
  NavItem,
  TrainingProgram,
} from '@/types/portfolio';

export const PERSONAL_INFO = {
  fullName: 'Md. Awal Howlader',
  monogram: 'AH',
  brandLogoSrc: nexgenLogo,
  subtitle: 'Educator. Technology Trainer. Digital Skills Mentor.',
  heroIntro:
    'Empowering individuals with practical digital skills, modern technology, and professional training for a smarter digital future.',
  primaryRoleLine: 'Director & Trainer — NexGen Tech Computer Training Centre, Jashore.',
  designations: [
    'Director & Trainer',
    'NexGen Tech Computer Training Centre, Jashore',
    'Expert in Web Design and Development',
    'Freelancing Trainer (NSDA Level-3)',
    'Digital Marketing for Freelancing',
  ],
  phoneDisplay: '0157120-7941',
  phoneHref: 'tel:+8801571207941',
  email: 'nexgentechbd2025@gmail.com',
  emailHref: 'mailto:nexgentechbd2025@gmail.com',
  website: 'https://nexgentech-bd.com/',
  facebook: 'https://www.facebook.com/nexgentechbd',
  institutionName: 'NexGen Tech Computer Training Centre, Jashore',
  address: '57/A, Wapda Garage Mor, Karbala, Jashore-7400, Bangladesh.',
  heroPortraitSrc: awalPortrait,
  aboutPortraitSrc: awalPortrait,
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'expertise', label: 'Expertise', index: '03' },
  { id: 'experience', label: 'Leadership', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'training', label: 'Training', index: '06' },
  { id: 'institution', label: 'NexGen Tech', index: '07' },
  { id: 'contact', label: 'Contact', index: '08' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'expertise', label: 'Expertise', index: '03' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'training', label: 'Training', index: '06' },
  { id: 'contact', label: 'Contact', index: '08' },
];

export const ABOUT_CONTENT = {
  sectionIndex: '02',
  eyebrow: 'About Me',
  headingPrefix: 'Beyond Teaching.',
  headingEmphasis: 'Building Digital Futures.',
  leadParagraph:
    'As Director and Trainer at NexGen Tech Computer Training Centre in Jashore, Md. Awal Howlader dedicates his work to bridging structured academic foundations with practical, industry-aligned digital capabilities.',
  paragraphs: [
    'His work brings together web design and development expertise, digital marketing knowledge, and NSDA Level-3 aligned freelancing training to help learners move from foundational computer literacy to confident, self-reliant digital practice.',
    'Every training track is built around hands-on execution, disciplined problem-solving, and clear conceptual understanding — equipping both academic ICT learners and career-focused trainees with skills they can apply in real-world environments.',
  ],
  highlights: [
    {
      label: 'Web Design & Development',
      detail: 'Structured instruction in modern layout craft, responsive architecture, and frontend engineering concepts.',
    },
    {
      label: 'Freelancing & Digital Marketing',
      detail: 'Practical preparation as a Freelancing Trainer (NSDA Level-3) combined with Digital Marketing for Freelancing.',
    },
    {
      label: 'Student Development',
      detail: 'Mentorship centered on practical learning, foundational clarity, and sustainable digital skill growth.',
    },
  ],
};

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'web-design-development',
    index: '01',
    title: 'Web Design & Development',
    subtitle: 'Modern Interfaces & Responsive Architecture',
    summary:
      'Teaching and building clean, structured, and responsive web experiences grounded in modern semantic markup and frontend standards.',
    pillars: [
      'Modern website design principles and visual hierarchy',
      'Responsive web development across desktop, tablet, and mobile viewports',
      'Core frontend development concepts and component thinking',
    ],
    outcome: 'Practical capability to design, structure, and deploy standards-compliant websites.',
    iconKey: 'code',
  },
  {
    id: 'digital-marketing',
    index: '02',
    title: 'Digital Marketing',
    subtitle: 'Strategic Online Presence & Freelancing Readiness',
    summary:
      'Equipping learners with structured digital marketing methodologies tailored for modern online ecosystems and independent client work.',
    pillars: [
      'Digital marketing fundamentals and channel strategy',
      'Online marketing execution and audience engagement',
      'Freelancing-oriented marketing skills for global workflows',
    ],
    outcome: 'Applied understanding of campaign planning, positioning, and online growth.',
    iconKey: 'megaphone',
  },
  {
    id: 'freelancing-training',
    index: '03',
    title: 'Freelancing Training',
    subtitle: 'NSDA Level-3 Aligned Career Preparation',
    summary:
      'Focused mentorship designed to translate technical knowledge into professional readiness for independent digital work.',
    pillars: [
      'Professional freelancing guidance and workflow discipline',
      'Practical skill development built through guided exercises',
      'Structured freelancing preparation aligned with NSDA Level-3 standards',
    ],
    outcome: 'Disciplined readiness to present skills professionally and deliver structured work.',
    iconKey: 'briefcase',
  },
  {
    id: 'basic-computer-training',
    index: '04',
    title: 'Basic Computer Training',
    subtitle: 'Foundational Digital Fluency',
    summary:
      'Building confident everyday computing competence for beginners, students, and aspiring professionals.',
    pillars: [
      'Computer fundamentals and operating environment fluency',
      'Essential digital productivity and documentation skills',
      'Practical computer education with guided hands-on lab sessions',
    ],
    outcome: 'Strong day-to-day technical confidence for study, office, and advanced specialization.',
    iconKey: 'monitor',
  },
  {
    id: 'ict-education',
    index: '05',
    title: 'ICT Education',
    subtitle: 'Structured Academic Curriculum Mastery',
    summary:
      'Dedicated academic instruction in Information and Communication Technology across higher secondary and undergraduate levels.',
    pillars: [
      'HSC ICT — conceptual clarity and structured examination readiness',
      'Honours 1st Year Basic ICT — core computing principles and applications',
      'Honours 2nd Year Applied ICT — practical and applied curriculum mastery',
    ],
    outcome: 'Clear conceptual command that connects classroom theory with practical digital literacy.',
    iconKey: 'graduation',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'nexgen-director-trainer',
    role: 'Director & Trainer',
    organization: 'NexGen Tech Computer Training Centre, Jashore',
    location: '57/A, Wapda Garage Mor, Karbala, Jashore-7400, Bangladesh',
    statusLabel: 'Current Leadership & Instruction',
    overview:
      'Leading academic direction, technical curriculum delivery, and practical student mentorship at NexGen Tech Computer Training Centre in Jashore.',
    responsibilities: [
      'Training and mentoring students across foundational, creative, technical, and academic tracks.',
      'Delivering structured computer education focused on practical competence and clarity.',
      'Guiding learners in web design and development from layout fundamentals to responsive implementation.',
      'Providing freelancing-related training as a Freelancing Trainer (NSDA Level-3) and Digital Marketing mentor.',
      'Supporting continuous, hands-on digital skill development tailored to real-world workflows.',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'mm-college',
    index: '01',
    level: "Honour's, Master's (Sociology)",
    institution: 'Govt. Michael Madhusudan College, Jashore',
    description:
      "Completed both Honour's and Master's degrees in Sociology from Govt. Michael Madhusudan College, Jashore, forming the higher academic foundation behind his work as an educator and technology trainer.",
    editableNote: 'Academic details maintained cleanly for future additions.',
  },
  {
    id: 'abdur-razzak-school',
    index: '02',
    level: 'School Education',
    institution: 'Abdur Razzak Preparatory School',
    description:
      'Completed foundational school education at Abdur Razzak Preparatory School, establishing early academic discipline and structured learning habits.',
    editableNote: 'Foundational academic milestone.',
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'digital-marketing-program',
    code: 'PRG-01',
    title: 'Digital Marketing',
    durationOrLevel: 'Career & Freelancing Track',
    category: 'professional',
    overview:
      'Structured training covering digital marketing fundamentals, online marketing workflows, and practical skills oriented toward freelancing.',
    focusAreas: ['Digital Marketing Fundamentals', 'Online Marketing Strategies', 'Freelancing-Oriented Practice'],
  },
  {
    id: 'graphic-design-program',
    code: 'PRG-02',
    title: 'Graphic Design',
    durationOrLevel: 'Creative Skills Track',
    category: 'professional',
    overview:
      'Hands-on visual design instruction focused on composition, layout precision, and practical digital asset creation.',
    focusAreas: ['Visual Composition', 'Digital Asset Creation', 'Practical Design Projects'],
  },
  {
    id: 'web-design-program',
    code: 'PRG-03',
    title: 'Web Design',
    durationOrLevel: 'Technical & Frontend Track',
    category: 'professional',
    overview:
      'Practical training in modern website structure, responsive layouts, and core frontend development concepts.',
    focusAreas: ['Modern Website Design', 'Responsive Layouts', 'Frontend Fundamentals'],
  },
  {
    id: 'video-editing-program',
    code: 'PRG-04',
    title: 'Video Editing',
    durationOrLevel: 'Digital Media Track',
    category: 'professional',
    overview:
      'Applied post-production training focused on narrative pacing, clean visual cuts, and modern digital media workflows.',
    focusAreas: ['Timeline Editing', 'Visual Storytelling', 'Media Export Workflows'],
  },
  {
    id: 'basic-computer-program',
    code: 'PRG-05',
    title: 'Basic Computer',
    durationOrLevel: '3 / 6 Months',
    category: 'professional',
    overview:
      'Comprehensive foundational computer training structured over 3-month and 6-month tracks for essential digital literacy.',
    focusAreas: ['Computer Fundamentals', 'Essential Digital Skills', 'Practical Lab Sessions'],
  },
  {
    id: 'hsc-ict-program',
    code: 'ICT-01',
    title: 'HSC (ICT)',
    durationOrLevel: 'Higher Secondary Academic Track',
    category: 'academic',
    overview:
      'Focused instruction aligned with the HSC ICT curriculum, emphasizing clear understanding and practical mastery.',
    focusAreas: ['Curriculum Mastery', 'Conceptual Clarity', 'Applied Problem Solving'],
  },
  {
    id: 'honours-1st-ict',
    code: 'ICT-02',
    title: 'Honours 1st Year (Basic ICT)',
    durationOrLevel: 'Undergraduate Academic Track',
    category: 'academic',
    overview:
      'Structured academic guidance for Honours 1st Year students building a solid foundation in Basic ICT.',
    focusAreas: ['Core Computing Concepts', 'Structured Theory', 'Practical Understanding'],
  },
  {
    id: 'honours-2nd-ict',
    code: 'ICT-03',
    title: 'Honours 2nd Year (Applied ICT)',
    durationOrLevel: 'Undergraduate Academic Track',
    category: 'academic',
    overview:
      'Dedicated academic training for Honours 2nd Year Applied ICT, linking syllabus principles to practical application.',
    focusAreas: ['Applied ICT Concepts', 'Analytical Preparation', 'Hands-On Guidance'],
  },
];

export const INSTITUTION_SHOWCASE_SLOTS: InstitutionShowcaseSlot[] = [
  {
    id: 'classroom-environment',
    label: '01 / Classroom Environment',
    caption: 'Dedicated space for classroom instruction photograph',
    aspect: 'aspect-[4/3]',
    imageSrc: null,
    imageAlt: 'Classroom instruction space at NexGen Tech Computer Training Centre, Jashore',
  },
  {
    id: 'practical-training',
    label: '02 / Practical Training',
    caption: 'Dedicated space for hands-on computer lab and web training photograph',
    aspect: 'aspect-[4/3]',
    imageSrc: null,
    imageAlt: 'Practical digital skills training session at NexGen Tech Computer Training Centre',
  },
  {
    id: 'student-activity',
    label: '03 / Student Mentorship',
    caption: 'Dedicated space for student workshop and mentoring activity photograph',
    aspect: 'aspect-[4/3]',
    imageSrc: null,
    imageAlt: 'Student activity and mentorship at NexGen Tech Computer Training Centre',
  },
];
