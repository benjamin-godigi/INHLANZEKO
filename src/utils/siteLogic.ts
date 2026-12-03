import type { GalleryItem, ServiceCategory, ServiceItem } from '../data/siteContent';

export interface ContactFormData {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  serviceRequired: string;
  location: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export type PageMode = 'website' | 'demo-video';

export interface VideoChapter {
  id: string;
  number: string;
  label: string;
  headline: string;
  summary: string;
  startSec: number;
  endSec: number;
}

export interface VideoCaptionCue {
  startSec: number;
  endSec: number;
  kicker: string;
  text: string;
}

export const DEMO_VIDEO_DURATION_SEC = 36;

export const DEMO_VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: 'intro',
    number: '01',
    label: 'Concept Hook',
    headline: 'Built to Win Schools & Bigger Contracts',
    summary: 'Opens with the INHLANZEKO logo, registration number, and KZN identity on a punchy 120 BPM intro.',
    startSec: 0,
    endSec: 4,
  },
  {
    id: 'hero',
    number: '02',
    label: 'Hero & Brand Identity',
    headline: 'Instant Credibility Above the Fold',
    summary: 'Showcases the school gutter & roof crew alongside "Keeping Schools Safe. Keeping Communities Clean."',
    startSec: 4,
    endSec: 9,
  },
  {
    id: 'services',
    number: '03',
    label: 'All 11 Core Services',
    headline: 'Every Service Organised to Convert',
    summary: 'Category filters and direct WhatsApp enquiry buttons across roof gutters, JoJo tanks, drains, and grounds.',
    startSec: 9,
    endSec: 14,
  },
  {
    id: 'gallery',
    number: '04',
    label: 'Project Gallery & Proof',
    headline: 'Visual Proof Principals & Boards Trust',
    summary: 'Filterable work showcase plus an interactive Before & After drainage and school grounds slider.',
    startSec: 14,
    endSec: 18,
  },
  {
    id: 'coverage',
    number: '05',
    label: 'KZN Base & SA Reach',
    headline: 'Umzinto Rooted · Nationwide Enquiries',
    summary: 'Highlights the Umdoni / KwaZulu-Natal home base while positioning INHLANZEKO for all 9 provinces.',
    startSec: 18,
    endSec: 22,
  },
  {
    id: 'mobile',
    number: '06',
    label: 'Mobile & Google Ready',
    headline: 'Sharp on Every Phone & Search Engine',
    summary: 'Side-by-side desktop and mobile preview optimised for school principals browsing on WhatsApp or Google.',
    startSec: 22,
    endSec: 27,
  },
  {
    id: 'contact',
    number: '07',
    label: '24/7 Quote Capture',
    headline: 'Turn Website Visitors into Real Leads',
    summary: 'Validated 7-field quote request form, Umzinto Google Maps card, and instant WhatsApp triggers.',
    startSec: 27,
    endSec: 31,
  },
  {
    id: 'launch',
    number: '08',
    label: 'Launch Official Site',
    headline: 'Ready to Go Live Today',
    summary: 'Swap in official contact numbers, email, and team site photos to launch INHLANZEKO online.',
    startSec: 31,
    endSec: 36,
  },
];

export const DEMO_VIDEO_CAPTIONS: VideoCaptionCue[] = [
  {
    startSec: 0,
    endSec: 2,
    kicker: '01 · WEBSITE CONCEPT FOR INHLANZEKO',
    text: 'BUILT TO WIN SCHOOLS & BIGGER CONTRACTS',
  },
  {
    startSec: 2,
    endSec: 4,
    kicker: '01 · FIRST IMPRESSION',
    text: 'YOUR NEW WEBSITE CONCEPT IS READY',
  },
  {
    startSec: 4,
    endSec: 6.5,
    kicker: '02 · HERO & OFFICIAL BRANDING',
    text: 'CUSTOM LOGO, REG. NO. & UMZINTO PRIDE',
  },
  {
    startSec: 6.5,
    endSec: 9,
    kicker: '02 · INSTANT CREDIBILITY',
    text: 'KEEPING SCHOOLS SAFE. KEEPING COMMUNITIES CLEAN.',
  },
  {
    startSec: 9,
    endSec: 11.5,
    kicker: '03 · ALL 11 CORE SERVICES',
    text: 'ROOFS, JOJO TANKS, DRAINS, GROUNDS & SCHOOLS',
  },
  {
    startSec: 11.5,
    endSec: 14,
    kicker: '03 · BUILT TO CONVERT',
    text: 'ONE-CLICK WHATSAPP ENQUIRIES ON EVERY SERVICE',
  },
  {
    startSec: 14,
    endSec: 18,
    kicker: '04 · GALLERY & BEFORE/AFTER',
    text: 'VISUAL PROOF PRINCIPALS & BOARDS TRUST',
  },
  {
    startSec: 18,
    endSec: 22,
    kicker: '05 · KZN ROOTED · SA READY',
    text: 'UMZINTO HOME BASE · NATIONWIDE ENQUIRIES',
  },
  {
    startSec: 22,
    endSec: 27,
    kicker: '06 · MOBILE-FIRST & GOOGLE READY',
    text: 'LOOKS SHARP ON PHONES & BUILT FOR GOOGLE SEARCH',
  },
  {
    startSec: 27,
    endSec: 31,
    kicker: '07 · LEAD CAPTURE ENGINE',
    text: 'TURN VISITORS INTO REAL QUOTES 24/7',
  },
  {
    startSec: 31,
    endSec: 36,
    kicker: '08 · LAUNCH YOUR OFFICIAL SITE',
    text: 'READY TO GO LIVE? REPLY ON WHATSAPP TODAY',
  },
];

export const INITIAL_CONTACT_FORM: ContactFormData = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  serviceRequired: '',
  location: '',
  message: '',
};

export function resolvePageModeFromLocation(
  search: string,
  hash: string,
  pathname = '/'
): PageMode {
  const params = new URLSearchParams(search);
  const pageParam = (params.get('page') || params.get('view') || '').trim().toLowerCase();
  const normalizedHash = hash.trim().toLowerCase();
  const normalizedPath = pathname.trim().toLowerCase();

  if (
    pageParam === 'demo-video' ||
    pageParam === 'video' ||
    normalizedHash === '#demo-video' ||
    normalizedPath === '/demo-video'
  ) {
    return 'demo-video';
  }
  return 'website';
}

export function getActiveVideoChapter(currentTimeSec: number): VideoChapter {
  const clamped = Math.max(0, currentTimeSec);
  const match = DEMO_VIDEO_CHAPTERS.find(
    (chapter) => clamped >= chapter.startSec && clamped < chapter.endSec
  );
  return match || DEMO_VIDEO_CHAPTERS[DEMO_VIDEO_CHAPTERS.length - 1];
}

export function getActiveVideoCaption(currentTimeSec: number): VideoCaptionCue {
  const clamped = Math.max(0, currentTimeSec);
  const match = DEMO_VIDEO_CAPTIONS.find(
    (cue) => clamped >= cue.startSec && clamped < cue.endSec
  );
  return match || DEMO_VIDEO_CAPTIONS[DEMO_VIDEO_CAPTIONS.length - 1];
}

export function formatVideoClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function buildWhatsAppMessage(serviceName?: string): string {
  const trimmed = serviceName?.trim();
  if (trimmed) {
    return `Hello INHLANZEKO PROFESSIONAL SERVICES. I would like to enquire about your ${trimmed} service.`;
  }
  return 'Hello INHLANZEKO PROFESSIONAL SERVICES. I would like to enquire about your services.';
}

export function formatSouthAfricanWhatsAppDigits(phone: string | null | undefined): string | null {
  if (!phone) {
    return null;
  }
  const cleanDigits = phone.replace(/\D/g, '');
  if (cleanDigits.length === 10 && cleanDigits.startsWith('0')) {
    return `27${cleanDigits.slice(1)}`;
  }
  if (cleanDigits.length < 9) {
    return null;
  }
  return cleanDigits;
}

export function buildWhatsAppHref(phoneDigits: string | null, serviceName?: string): string | null {
  const normalizedDigits = formatSouthAfricanWhatsAppDigits(phoneDigits);
  if (!normalizedDigits) {
    return null;
  }
  const message = encodeURIComponent(buildWhatsAppMessage(serviceName));
  return `https://wa.me/${normalizedDigits}?text=${message}`;
}

export function buildDesignerWhatsAppHref(phone: string | null | undefined): string | null {
  const normalizedDigits = formatSouthAfricanWhatsAppDigits(phone);
  if (!normalizedDigits) {
    return null;
  }
  const message = encodeURIComponent(
    'Hello! I viewed the website demo for INHLANZEKO PROFESSIONAL SERVICES and would like to discuss getting a website like this.'
  );
  return `https://wa.me/${normalizedDigits}?text=${message}`;
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const normalizedPhone = data.phone.replace(/[\s\-().+]/g, '');
  if (!data.phone.trim()) {
    errors.phone = 'Please provide a contact phone number.';
  } else if (!/^\d{9,15}$/.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid South African or international phone number (9–15 digits).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!data.email.trim()) {
    errors.email = 'Please provide your email address.';
  } else if (!emailPattern.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.serviceRequired.trim()) {
    errors.serviceRequired = 'Please select the service you require.';
  }

  if (!data.location.trim() || data.location.trim().length < 2) {
    errors.location = 'Please enter your town, city, or province.';
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please include brief details about your site or requirement (at least 10 characters).';
  }

  return errors;
}

export function hasFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function filterServices(services: ServiceItem[], category: ServiceCategory): ServiceItem[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function filterGallery(items: GalleryItem[], category: string): GalleryItem[] {
  if (!category || category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function formatEnquirySummary(data: ContactFormData): string {
  return [
    'INHLANZEKO PROFESSIONAL SERVICES (PTY) LTD — ENQUIRY DRAFT (DEMO)',
    `Full Name: ${data.fullName.trim()}`,
    `Company / Organisation: ${data.company.trim() || 'Not specified'}`,
    `Phone Number: ${data.phone.trim()}`,
    `Email Address: ${data.email.trim()}`,
    `Service Required: ${data.serviceRequired.trim()}`,
    `Location: ${data.location.trim()}`,
    `Message: ${data.message.trim()}`,
  ].join('\n');
}
