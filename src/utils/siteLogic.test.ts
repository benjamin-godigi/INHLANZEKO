import test from 'node:test';
import assert from 'node:assert/strict';
import { GALLERY_ITEMS, SERVICES } from '../data/siteContent';
import {
  buildDesignerWhatsAppHref,
  buildWhatsAppHref,
  buildWhatsAppMessage,
  filterGallery,
  filterServices,
  formatEnquirySummary,
  formatSouthAfricanWhatsAppDigits,
  hasFormErrors,
  INITIAL_CONTACT_FORM,
  validateContactForm,
} from './siteLogic';

test('all 11 required services exist with unique titles and 11 unique real photos', () => {
  assert.equal(SERVICES.length, 11);
  const titles = new Set(SERVICES.map((s) => s.title));
  assert.equal(titles.size, 11);

  const photoPaths = SERVICES.filter((s) => s.visualType === 'photo' && Boolean(s.imageSrc)).map(
    (s) => s.imageSrc
  );
  assert.equal(photoPaths.length, 11);
  const uniquePhotos = new Set(photoPaths);
  assert.equal(uniquePhotos.size, 11);
});

test('buildWhatsAppMessage formats general and service-specific enquiries', () => {
  assert.equal(
    buildWhatsAppMessage(),
    'Hello INHLANZEKO PROFESSIONAL SERVICES. I would like to enquire about your services.'
  );
  assert.equal(
    buildWhatsAppMessage('Roof & Gutter Cleaning'),
    'Hello INHLANZEKO PROFESSIONAL SERVICES. I would like to enquire about your Roof & Gutter Cleaning service.'
  );
});

test('buildWhatsAppHref and buildDesignerWhatsAppHref format SA local and international numbers', () => {
  assert.equal(buildWhatsAppHref(null, 'JoJo Tank Cleaning'), null);
  assert.equal(buildWhatsAppHref('123', 'JoJo Tank Cleaning'), null);
  const url = buildWhatsAppHref('+27 82 555 0199', 'JoJo Tank Cleaning');
  assert.ok(url?.startsWith('https://wa.me/27825550199?text='));
  assert.ok(url?.includes('JoJo%20Tank%20Cleaning'));

  assert.equal(formatSouthAfricanWhatsAppDigits('0664846986'), '27664846986');
  const designerUrl = buildDesignerWhatsAppHref('0664846986');
  assert.ok(designerUrl?.startsWith('https://wa.me/27664846986?text='));
  assert.ok(designerUrl?.includes('INHLANZEKO'));
});

test('validateContactForm rejects empty or invalid inputs and accepts valid South African enquiry', () => {
  const emptyErrors = validateContactForm(INITIAL_CONTACT_FORM);
  assert.equal(hasFormErrors(emptyErrors), true);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.serviceRequired);
  assert.ok(emptyErrors.location);
  assert.ok(emptyErrors.message);

  const invalidPhoneEmailErrors = validateContactForm({
    fullName: 'Sipho Ndlovu',
    company: 'Umdoni Primary School',
    phone: 'abc12',
    email: 'not-an-email',
    serviceRequired: 'Roof & Gutter Cleaning',
    location: 'Umzinto, KZN',
    message: 'Need quote for cleaning gutters across 4 classroom blocks.',
  });
  assert.ok(invalidPhoneEmailErrors.phone);
  assert.ok(invalidPhoneEmailErrors.email);
  assert.equal(invalidPhoneEmailErrors.fullName, undefined);

  const validErrors = validateContactForm({
    fullName: 'Sipho Ndlovu',
    company: 'Umdoni Primary School',
    phone: '+27 82 123 4567',
    email: 'principal@umdonischool.example.za',
    serviceRequired: 'Roof & Gutter Cleaning',
    location: 'Umzinto, KwaZulu-Natal',
    message: 'Requesting a site inspection and quotation for 4 classroom blocks.',
  });
  assert.equal(hasFormErrors(validErrors), false);
});

test('filterServices and filterGallery filter cleanly by category', () => {
  assert.equal(filterServices(SERVICES, 'all').length, 11);
  assert.equal(filterServices(SERVICES, 'exterior-roof').length, 2);
  assert.equal(filterServices(SERVICES, 'grounds-parks').length, 5);
  assert.equal(filterServices(SERVICES, 'drainage-sanitation').length, 4);

  assert.equal(filterGallery(GALLERY_ITEMS, 'All').length, 6);
  assert.equal(filterGallery(GALLERY_ITEMS, 'Drain Cleaning').length, 1);
});

test('formatEnquirySummary produces clean multiline draft summary', () => {
  const summary = formatEnquirySummary({
    fullName: 'Thandi Mkhize',
    company: '',
    phone: '039 555 0100',
    email: 'thandi@example.co.za',
    serviceRequired: 'JoJo Tank Cleaning',
    location: 'Scottburgh, KZN',
    message: 'Two 5000L JoJo tanks require interior cleaning.',
  });
  assert.ok(summary.includes('INHLANZEKO PROFESSIONAL SERVICES (PTY) LTD'));
  assert.ok(summary.includes('Company / Organisation: Not specified'));
  assert.ok(summary.includes('Service Required: JoJo Tank Cleaning'));
});
