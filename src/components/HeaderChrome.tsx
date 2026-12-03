import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Monitor, Play, X } from 'lucide-react';
import { DEMO_CONFIG } from '../data/siteContent';
import { buildDesignerWhatsAppHref } from '../utils/siteLogic';
import { BrandMark } from './BrandMark';

interface HeaderChromeProps {
  onOpenDesignerModal: () => void;
  onOpenVideoPage: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const HeaderChrome: React.FC<HeaderChromeProps> = ({
  onOpenDesignerModal,
  onOpenVideoPage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const designerWhatsAppHref = buildDesignerWhatsAppHref(DEMO_CONFIG.designerWhatsappNumber);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* 1. Mandatory Sticky Demo Announcement Banner */}
      <div
        role="region"
        aria-label="Website demonstration announcement"
        className="bg-[#0B1E3D] text-white border-b border-white/15"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-2 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <Monitor
              className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#F2B749] shrink-0 animate-icon-pulse-soft"
              aria-hidden="true"
            />
            <p className="text-[11px] sm:text-xs leading-snug text-slate-100 line-clamp-2 sm:line-clamp-none">
              <span className="font-semibold text-[#F2B749]">
                Website Demo for INHLANZEKO
              </span>{' '}
              — Like what you see?
            </p>
          </div>
          <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={onOpenVideoPage}
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Play className="h-3 w-3 fill-current text-[#F2B749]" aria-hidden="true" />
              <span>Watch 36s Video</span>
            </button>
            {designerWhatsAppHref ? (
              <a
                href={designerWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                title={`Chat with the designer on WhatsApp (${DEMO_CONFIG.designerPhonePlaceholder})`}
                className="whitespace-nowrap inline-flex items-center justify-center rounded-md bg-[#F2B749] px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-[#0B1E3D] hover:bg-[#f7c86d] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all cursor-pointer"
              >
                Contact the Designer
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenDesignerModal}
                className="whitespace-nowrap rounded-md bg-[#F2B749] px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-[#0B1E3D] hover:bg-[#f7c86d] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all cursor-pointer"
              >
                Contact the Designer
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Main Sticky Navigation Bar (3-zone contract) */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_12px_rgba(11,30,61,0.06)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-2 sm:py-3 min-h-[56px] sm:min-h-[72px] flex items-center justify-between gap-5 lg:gap-10">
          {/* Zone 1: Brand badge + single-line wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-3 sm:gap-3.5 min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D63DC] rounded-md"
          >
            <BrandMark
              size={36}
              className="transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2"
            />
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[#0B1E3D] whitespace-nowrap transition-colors group-hover:text-[#0F4392]">
              <span className="sm:hidden">INHLANZEKO</span>
              <span className="hidden sm:inline">INHLANZEKO PROFESSIONAL SERVICES</span>
            </span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-[#0F4392] underline-offset-8 hover:underline decoration-2 decoration-[#1D63DC] transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D63DC] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0F4392] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#1D63DC] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4392]"
            >
              Get a Quote
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-slate-200 text-[#0B1E3D] hover:bg-slate-100 active:scale-95 transition-all cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 transition-transform duration-200 rotate-90" />
              ) : (
                <Menu className="h-5 w-5 transition-transform duration-200" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleMobileNavClick}
                    className="px-3 py-3 text-base font-medium text-slate-800 hover:bg-[#E8F1FD] hover:text-[#0F4392] rounded-lg transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={handleMobileNavClick}
                  className="mt-2 flex items-center justify-center rounded-lg bg-[#0F4392] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1D63DC] transition-colors"
                >
                  Get a Quote
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
};
