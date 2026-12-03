import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, Check, Copy, ExternalLink, Info, MessageCircle, Monitor, X } from 'lucide-react';
import { COMPANY_INFO, DEMO_CONFIG } from '../data/siteContent';
import { buildDesignerWhatsAppHref, buildWhatsAppHref, buildWhatsAppMessage } from '../utils/siteLogic';

interface DesignerModalProps {
  open: boolean;
  onClose: () => void;
}

export const DesignerContactModal: React.FC<DesignerModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="designer-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1E3D] text-[#F2B749]">
                  <Monitor className="h-5 w-5 animate-icon-pulse-soft" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1D63DC]">
                    Website Concept Designer
                  </p>
                  <h3 id="designer-modal-title" className="font-display text-lg font-bold text-[#0B1E3D]">
                    {DEMO_CONFIG.agencyName}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close designer contact modal"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-slate-600">
              <p>
                This website is an independent demonstration created for{' '}
                <strong className="text-[#0B1E3D]">{COMPANY_INFO.legalName}</strong>. It is not the company’s
                official published website.
              </p>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs">
                <p className="font-display text-sm font-bold text-[#0B1E3D]">
                  Designer Contact Details (Placeholder Configuration)
                </p>
                <p>
                  <span className="font-semibold text-slate-700">Agency / Designer:</span>{' '}
                  {DEMO_CONFIG.agencyName}
                </p>
                <p className="font-mono text-slate-700">
                  <span className="font-sans font-semibold">Email:</span> {DEMO_CONFIG.designerEmailPlaceholder}
                </p>
                <p className="font-mono text-slate-700">
                  <span className="font-sans font-semibold">Phone / WhatsApp:</span>{' '}
                  {DEMO_CONFIG.designerPhonePlaceholder}
                </p>
              </div>

              <div className="rounded-xl border border-blue-200 bg-[#E8F1FD]/60 p-4 text-xs leading-relaxed text-[#0B1E3D]">
                <strong>Ready to activate for your business?</strong> Replace the official circular emblem file,
                confirmed WhatsApp &amp; telephone numbers, official company email, and verified project photographs to
                publish this site live.
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {buildDesignerWhatsAppHref(DEMO_CONFIG.designerWhatsappNumber) && (
                <a
                  href={buildDesignerWhatsAppHref(DEMO_CONFIG.designerWhatsappNumber) || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#047857] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#065F46] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Designer</span>
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#0F4392] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D63DC] transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface WhatsAppPreviewModalProps {
  open: boolean;
  serviceName?: string;
  onClose: () => void;
}

export const WhatsAppPreviewModal: React.FC<WhatsAppPreviewModalProps> = ({
  open,
  serviceName,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const message = buildWhatsAppMessage(serviceName);
  const liveHref = buildWhatsAppHref(DEMO_CONFIG.whatsappNumberDigits, serviceName);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <MessageCircle className="h-5 w-5 animate-icon-pulse-soft" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    WhatsApp Enquiry Preview
                  </p>
                  <h3 id="whatsapp-modal-title" className="font-display text-lg font-bold text-[#0B1E3D]">
                    {serviceName ? serviceName : 'General Service Enquiry'}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close WhatsApp preview modal"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-slate-800">
                <Info
                  className="h-4 w-4 shrink-0 text-amber-700 mt-0.5 animate-icon-pulse-soft"
                  aria-hidden="true"
                />
                <span>
                  <strong>Recipient Placeholder:</strong>{' '}
                  <span className="font-mono">{DEMO_CONFIG.whatsappPlaceholder}</span>. Once the company confirms its
                  primary WhatsApp number, this button will launch WhatsApp directly with the message below.
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-600">Prefilled WhatsApp Message:</p>
                <div className="mt-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-[#0B1E3D]">
                  {message}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="group inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 scale-110 transition-transform" aria-hidden="true" />
                    <span>Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="h-4 w-4 transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>Copy Prefilled Message</span>
                  </>
                )}
              </button>

              {liveHref ? (
                <a
                  href={liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <span>Open in WhatsApp</span>
                  <ExternalLink
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-[#0F4392] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#1D63DC] transition-colors cursor-pointer"
                >
                  Done
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface FloatingWhatsAppButtonProps {
  onClick: () => void;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({ onClick }) => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-[76px] right-4 sm:right-5 z-40 flex flex-col items-end gap-3"
    >
      {/* Circular Back to Top Button */}
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label="Back to top"
        title="Back to top"
        className="group inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0F4392] text-white ring-1 ring-white/25 shadow-[0_6px_18px_rgba(15,67,146,0.36)] hover:bg-[#1D63DC] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D63DC]"
      >
        <ArrowUp
          className="h-5 w-5 stroke-[2] transition-transform duration-200 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>

      {/* Pill Chat on WhatsApp Button positioned above Netlify badge */}
      <button
        type="button"
        onClick={onClick}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#047857] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(4,120,87,0.34)] hover:bg-[#065F46] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 fill-current animate-icon-pulse-soft transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.23-8.24 8.23zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.75.59.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z" />
        </svg>
        <span>Chat on WhatsApp</span>
      </button>
    </motion.div>
  );
};
