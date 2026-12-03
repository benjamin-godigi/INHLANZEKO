import React, { useState } from 'react';
import { ArrowRight, Building2, MessageCircle, Play } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { AnimatedHeadline, RevealBlock } from './MotionPrimitives';
import { COMPANY_INFO } from '../data/siteContent';

interface HeroSectionProps {
  onOpenWhatsApp: (serviceName?: string) => void;
  onOpenVideoPage: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenWhatsApp,
  onOpenVideoPage,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden bg-[#0B1E3D]">
      {/* Full-width Hero Visual */}
      <div className="relative min-h-[580px] lg:min-h-[660px] flex items-center">
        {!imgError ? (
          <img
            src="/src/assets/images/hero_school_gutter_crew_1796308648370.jpg"
            alt="Three Black South African tradespeople wearing blue overalls and safety hard hats cleaning gutters on a South African school roof"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B1E3D] via-[#0F4392] to-[#1D63DC] flex items-center justify-center">
            <Building2 className="h-24 w-24 text-white/20 animate-icon-float" aria-hidden="true" />
          </div>
        )}

        {/* Measured contrast scrim for WCAG AA legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071426]/92 via-[#071426]/74 to-[#071426]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 py-8 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            {/* Official badge + verified identity metadata (zero-pill unboxed typography) */}
            <RevealBlock immediate delay={0.04} y={10}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <BrandMark
                  size={48}
                  variant="badge"
                  className="transition-transform duration-200 hover:scale-105"
                />
                <div className="text-white/95">
                  <p className="font-display text-xs sm:text-base font-bold tracking-wide text-white">
                    {COMPANY_INFO.legalName}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-sm text-blue-100">
                    <span className="font-mono tabular-nums">Reg. No. {COMPANY_INFO.registrationNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{COMPANY_INFO.tagline}</span>
                    <span aria-hidden="true">·</span>
                    <span>Umzinto, KwaZulu-Natal</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">071 ••• •••• / 068 ••• ••••</span>
                  </div>
                </div>
              </div>
            </RevealBlock>

            <AnimatedHeadline
              as="h1"
              immediate
              delay={0.08}
              text={COMPANY_INFO.heroHeadline}
              className="font-display text-white font-extrabold tracking-tight leading-[1.08] text-balance text-[clamp(1.85rem,4.2vw,3.65rem)]"
            />

            <RevealBlock immediate delay={0.22}>
              <p className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-lg leading-relaxed text-slate-100/95">
                {COMPANY_INFO.heroSupport}
              </p>
            </RevealBlock>

            {/* Primary & Secondary CTAs */}
            <RevealBlock immediate delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#services"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D63DC] px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#2572F2] active:scale-[0.98] transition-all shadow-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenWhatsApp()}
                  className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle
                    className="h-4 w-4 animate-icon-pulse-soft transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                    aria-hidden="true"
                  />
                  <span>Enquire on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenVideoPage}
                  className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#F2B749]/65 bg-[#071426]/65 backdrop-blur-sm px-5 py-3.5 text-sm sm:text-base font-semibold text-[#F2B749] hover:bg-[#F2B749] hover:text-[#0B1E3D] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B749]"
                >
                  <Play
                    className="h-4 w-4 fill-current transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>Watch 36s Video Demo</span>
                </button>
              </div>
            </RevealBlock>

            <RevealBlock immediate delay={0.36} y={8}>
              <p className="mt-5 flex flex-wrap items-center gap-2 text-xs text-blue-100/90">
                <span className="inline-flex items-center rounded border border-white/25 bg-white/15 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white">
                  Sample Visual
                </span>
                <span>
                  Demonstration concept imagery · Official client site photos and verified contact details activate on
                  launch.
                </span>
              </p>
            </RevealBlock>
          </div>
        </div>

        <span className="pointer-events-none hidden md:inline-flex absolute bottom-4 right-4 z-10 rounded-md border border-white/20 bg-[#071426]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
          Sample Visual
        </span>
      </div>
    </section>
  );
};
