import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, DEMO_CONFIG, SERVICES } from '../data/siteContent';
import {
  type ContactFormData,
  type ContactFormErrors,
  formatEnquirySummary,
  hasFormErrors,
  INITIAL_CONTACT_FORM,
  validateContactForm,
} from '../utils/siteLogic';
import { BrandMark } from './BrandMark';
import { AnimatedHeadline, RevealBlock } from './MotionPrimitives';

interface ContactAndFooterSectionProps {
  onOpenWhatsApp: (serviceName?: string) => void;
  onOpenDesignerModal: () => void;
  onOpenVideoPage: () => void;
}

export const ContactAndFooterSection: React.FC<ContactAndFooterSectionProps> = ({
  onOpenWhatsApp,
  onOpenDesignerModal,
  onOpenVideoPage,
}) => {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedPreview, setSubmittedPreview] = useState<ContactFormData | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submittedPreview) {
      setSubmittedPreview(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    if (hasFormErrors(validationErrors)) {
      setSubmittedPreview(null);
      return;
    }
    setSubmittedPreview(formData);
  };

  const handleCopySummary = async () => {
    if (!submittedPreview) return;
    try {
      await navigator.clipboard.writeText(formatEnquirySummary(submittedPreview));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <>
      {/* 10. Contact and Enquiry Section */}
      <section id="contact" className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <RevealBlock>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D63DC]">
                Contact &amp; Enquiries
              </p>
            </RevealBlock>
            <AnimatedHeadline
              text="Let’s Create Cleaner, Safer Spaces Together."
              className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D] text-balance"
            />
            <RevealBlock delay={0.1}>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Looking for professional cleaning and maintenance services? Get in touch with{' '}
                {COMPANY_INFO.shortName} PROFESSIONAL SERVICES.
              </p>
            </RevealBlock>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Contact Channels + Umzinto KZN Location Card */}
            <RevealBlock delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
                <div>
                  <p className="font-display text-base font-bold text-[#0B1E3D]">
                    Direct Contact Channels (Demo Placeholders)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Masked placeholders are shown below so no contact details are fabricated before client
                    confirmation.
                  </p>
                </div>

                <div className="space-y-4 border-t border-slate-100 pt-4 text-sm">
                  <div className="group flex items-start gap-3">
                    <MessageCircle
                      className="h-5 w-5 text-[#0F4392] shrink-0 mt-0.5 animate-icon-pulse-soft transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B1E3D]">WhatsApp Enquiries</p>
                      <p className="text-xs text-slate-600 font-mono">{DEMO_CONFIG.whatsappPlaceholder}</p>
                      <button
                        type="button"
                        onClick={() => onOpenWhatsApp()}
                        className="group/link mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D63DC] hover:underline cursor-pointer"
                      >
                        <span>Preview WhatsApp Enquiry Message</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3">
                    <Phone
                      className="h-5 w-5 text-[#0F4392] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B1E3D]">Telephone</p>
                      <p className="text-xs text-slate-600 font-mono">{DEMO_CONFIG.phonePlaceholder}</p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3">
                    <Mail
                      className="h-5 w-5 text-[#0F4392] shrink-0 mt-0.5 animate-icon-float transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B1E3D]">Email</p>
                      <p className="text-xs text-slate-600 font-mono">{DEMO_CONFIG.emailPlaceholder}</p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-3">
                    <MapPin
                      className="h-5 w-5 text-[#0F4392] shrink-0 mt-0.5 animate-icon-pin-bob transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B1E3D]">Base Location &amp; Google Profile</p>
                      <p className="text-xs text-slate-700">{COMPANY_INFO.location}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{DEMO_CONFIG.googleBusinessPlaceholder}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Umzinto Location Card */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="bg-gradient-to-br from-[#0B1E3D] to-[#0F4392] p-5 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-blue-200">Verified Base Location</p>
                      <h3 className="font-display text-lg font-bold">Umzinto, KwaZulu-Natal</h3>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-blue-100">
                      30.30° S, 30.66° E
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                    Serving Umzinto, Umdoni South Coast, eThekwini, greater KwaZulu-Natal, and nationwide client
                    enquiries across South Africa.
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Umzinto,KwaZulu-Natal,South+Africa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#0F4392] hover:bg-[#E8F1FD] transition-colors"
                  >
                    <MapPin
                      className="h-4 w-4 animate-icon-pin-bob"
                      aria-hidden="true"
                    />
                    <span>Open Umzinto on Google Maps</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </RevealBlock>

            {/* Right Column: Validated 7-Field Contact Form */}
            <RevealBlock delay={0.14} className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="border-b border-slate-100 pb-5">
                <h3 className="font-display text-xl font-bold text-[#0B1E3D]">
                  Request a Site Assessment or Service Quote
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Demo notice: This form validates all inputs in real time and generates a structured enquiry
                  preview. Live email delivery activates once connected to the company’s official inbox.
                </p>
              </div>

              {submittedPreview && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5 text-slate-900"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-[#0F4392] shrink-0 mt-0.5 animate-icon-pulse-soft"
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-sm font-bold text-[#0B1E3D]">
                        Enquiry Validated — Demo Mode Preview (Not Sent to Company)
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        Your enquiry passed all validation checks. Because this is an independent demonstration
                        website, backend email delivery requires activation before launch—no message has been sent
                        to {COMPANY_INFO.legalName}.
                      </p>
                      <pre className="mt-3 overflow-x-auto rounded-lg border border-amber-200 bg-white p-3 font-mono text-[11px] leading-relaxed text-slate-700 whitespace-pre-wrap">
                        {formatEnquirySummary(submittedPreview)}
                      </pre>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="group inline-flex items-center gap-1.5 rounded-lg bg-[#0F4392] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1D63DC] transition-colors cursor-pointer"
                        >
                          <Copy
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:scale-110"
                            aria-hidden="true"
                          />
                          <span>{copiedSummary ? 'Copied Draft' : 'Copy Enquiry Summary'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedPreview(null);
                            setFormData(INITIAL_CONTACT_FORM);
                          }}
                          className="text-xs font-semibold text-slate-600 hover:text-[#0B1E3D] underline cursor-pointer"
                        >
                          Reset Form
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-fullName" className="block text-xs font-semibold text-slate-700">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="e.g. Thabo Mkhize"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D63DC] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 animate-icon-pulse-soft" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-slate-700">
                      Company / School / Organisation
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleFieldChange('company', e.target.value)}
                      placeholder="e.g. Umzinto Primary School"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D63DC] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="e.g. +27 82 000 0000"
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D63DC] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/20"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 animate-icon-pulse-soft" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="name@organisation.co.za"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D63DC] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 animate-icon-pulse-soft" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-700">
                      Service Required <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="serviceRequired"
                      value={formData.serviceRequired}
                      onChange={(e) => handleFieldChange('serviceRequired', e.target.value)}
                      aria-invalid={Boolean(errors.serviceRequired)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D63DC] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/20"
                    >
                      <option value="">Select a service...</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.number}. {s.title}
                        </option>
                      ))}
                      <option value="Multiple / Combined Facility Services">
                        Multiple / Combined Facility Services
                      </option>
                    </select>
                    {errors.serviceRequired && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 animate-icon-pulse-soft" aria-hidden="true" />
                        <span>{errors.serviceRequired}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-location" className="block text-xs font-semibold text-slate-700">
                      Location (Town / Province) <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-location"
                      name="location"
                      type="text"
                      value={formData.location}
                      onChange={(e) => handleFieldChange('location', e.target.value)}
                      placeholder="e.g. Umzinto, KwaZulu-Natal"
                      aria-invalid={Boolean(errors.location)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D63DC] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/20"
                    />
                    {errors.location && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 animate-icon-pulse-soft" aria-hidden="true" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                    Message &amp; Site Requirements <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Briefly describe the facility, approximate size, and preferred dates..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D63DC] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/20"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 animate-icon-pulse-soft" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F4392] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D63DC] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4392]"
                  >
                    <Send
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>Preview Validated Enquiry</span>
                  </button>
                  <span className="text-xs text-slate-500">
                    Backend delivery disabled in Demo Mode
                  </span>
                </div>
              </form>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 11. Footer & Second Demo Disclaimer */}
      <footer className="bg-[#0B1E3D] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 pb-36 sm:pt-16 sm:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <BrandMark
                  size={46}
                  variant="badge"
                  className="transition-transform duration-200 hover:scale-105"
                />
                <div>
                  <p className="font-display text-base font-bold text-white">
                    {COMPANY_INFO.legalName}
                  </p>
                  <p className="mt-0.5 text-xs text-blue-200">{COMPANY_INFO.tagline}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/80 max-w-md">
                {COMPANY_INFO.aboutStatement}
              </p>
              <div className="mt-4 space-y-1 text-xs text-blue-200/80 font-mono tabular-nums">
                <p>Registration Number: {COMPANY_INFO.registrationNumber}</p>
                <p>Location: {COMPANY_INFO.location}</p>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="font-display text-sm font-bold text-white">Quick Navigation</p>
              <ul className="mt-3 space-y-2 text-sm text-blue-100/80">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Our Services (11)
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-white transition-colors">
                    Project Gallery
                  </a>
                </li>
                <li>
                  <a href="#coverage" className="hover:text-white transition-colors">
                    Service Coverage
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact &amp; Quote
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-display text-sm font-bold text-white">Key Services</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-blue-100/80">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <a href="#services" className="hover:text-white transition-colors">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mandatory Second Demo Disclaimer */}
          <div className="mt-10 rounded-xl border border-white/15 bg-white/[0.05] p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm leading-relaxed text-blue-100">
                This website is a demonstration concept created to showcase a potential online presence for{' '}
                <strong className="text-white">{COMPANY_INFO.legalName}</strong>. The website and its content
                are not yet the company’s official published website.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onOpenVideoPage}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-[#F2B749]" aria-hidden="true" />
                  <span>Watch 36s Video</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenDesignerModal}
                  className="whitespace-nowrap rounded-lg border border-[#F2B749]/60 px-4 py-2 text-xs font-semibold text-[#F2B749] hover:bg-[#F2B749] hover:text-[#0B1E3D] transition-colors cursor-pointer"
                >
                  Contact the Web Designer
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-blue-200/75">
            <p>
              Concept Preview for {COMPANY_INFO.legalName} · Reg. No. {COMPANY_INFO.registrationNumber} ·
              Umzinto, KwaZulu-Natal
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
