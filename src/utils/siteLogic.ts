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

export const INITIAL_CONTACT_FORM: ContactFormData = {
  fullName: '',
  company: '',
  phone: '',
  email: '',
  serviceRequired: '',
  location: '',
  message: '',
};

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
