import React, { useState } from 'react';
import { Award, Building2, HardHat, HeartHandshake, Layers, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { COMPANY_INFO, TRUST_HIGHLIGHTS, WHY_CHOOSE_PILLARS } from '../data/siteContent';
import { AnimatedHeadline, AnimatedIconFrame, RevealBlock } from './MotionPrimitives';

const PILLAR_ICONS = {
  Sparkles,
  HardHat,
  Award,
  Layers,
  HeartHandshake,
  MapPin,
};

const PILLAR_ICON_MOTION: Record<keyof typeof PILLAR_ICONS, string> = {
  Sparkles: 'animate-icon-twinkle',
  HardHat: 'animate-icon-float',
  Award: 'animate-icon-pulse-soft',
  Layers: 'animate-icon-float',
  HeartHandshake: 'animate-icon-pulse-soft',
  MapPin: 'animate-icon-pin-bob',
};

export const AboutAndWhySection: React.FC = () => {
  const [aboutImgError, setAboutImgError] = useState(false);

  return (
    <>
      {/* 4. About the Company */}
      <section id="about" className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Text Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <RevealBlock>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D63DC]">
                  About Inhlanzeko
                </p>
              </RevealBlock>
              <AnimatedHeadline
                text="Protecting the Places That Matter."
                className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D] text-balance"
              />

              <RevealBlock delay={0.08}>
                <p className="mt-5 text-lg sm:text-xl font-medium leading-relaxed text-[#0F4392]">
                  “{COMPANY_INFO.aboutStatement}”
                </p>
              </RevealBlock>

              <RevealBlock delay={0.14}>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                  <p>
                    {COMPANY_INFO.legalName} is a Black-owned South African cleaning, environmental maintenance, and
                    grounds management business rooted in Umzinto, KwaZulu-Natal. Our work centres on dependable care for
                    learning environments, public facilities, and commercial premises.
                  </p>
                  <p>
                    From clearing school roof gutters and sanitising rainwater JoJo tanks to maintaining gardens, sports
                    fields, ablution facilities, and stormwater drains, our teams focus on practical workmanship, site
                    safety, and visible pride in every space we serve.
                  </p>
                </div>
              </RevealBlock>

              {/* Verified Registration Ledger (Clean hairline border, zero fake stats) */}
              <RevealBlock delay={0.2}>
                <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-white p-5">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Registered Entity</dt>
                    <dd className="mt-1 font-display text-sm font-bold text-[#0B1E3D]">
                      {COMPANY_INFO.legalName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Registration Number</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#0F4392]">
                      {COMPANY_INFO.registrationNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Base Location</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800">{COMPANY_INFO.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Service Reach</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800">Nationwide Enquiries Welcome</dd>
                  </div>
                </dl>
              </RevealBlock>
            </div>

            {/* Visual Column */}
            <RevealBlock delay={0.12} className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[340px] lg:min-h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-200">
                {!aboutImgError ? (
                  <img
                    src="/src/assets/images/about_school_care_team_1796308650213.jpg"
                    alt="Two Black South African cleaning professionals in navy uniforms maintaining a sunlit South African school walkway"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#0F4392] to-[#1D63DC] flex flex-col items-center justify-center p-8 text-white">
                    <Building2 className="h-16 w-16 text-white/40 animate-icon-float" aria-hidden="true" />
                    <p className="mt-3 font-display text-base font-semibold">Institutional Care Team</p>
                  </div>
                )}
                <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-md border border-white/20 bg-[#071426]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm shadow-sm">
                  Sample Visual
                </span>
              </div>
              <p className="mt-2.5 flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-[#1D63DC] shrink-0 animate-icon-pulse-soft" aria-hidden="true" />
                <span>Sample Visual · Illustrative South African institutional maintenance crew</span>
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 5. Trust and Credibility Highlights */}
      <section aria-label="Trust and credibility highlights" className="bg-[#E8F1FD]/65 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-7 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {TRUST_HIGHLIGHTS.map((item, idx) => (
              <RevealBlock
                key={item.label}
                delay={idx * 0.06}
                y={12}
                className="border-t sm:border-t-0 sm:border-r last:border-r-0 border-blue-200/80 pt-3 sm:pt-0 sm:pr-6"
              >
                <p className="font-display text-sm font-bold text-[#0F4392]">{item.label}</p>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700">{item.detail}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const WhyChooseSection: React.FC = () => {
  return (
    <section id="why-inhlanzeko" className="bg-[#0B1E3D] text-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <RevealBlock>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
              Why Choose INHLANZEKO
            </p>
          </RevealBlock>
          <AnimatedHeadline
            text="Professional Service. Cleaner Environments. Safer Spaces."
            className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance"
          />
          <RevealBlock delay={0.1}>
            <p className="mt-4 text-base leading-relaxed text-blue-100/85">
              Built around reliability, practical safety habits, and respect for every school, clinic, office, and
              community facility we maintain.
            </p>
          </RevealBlock>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.iconName];
            const motionClass = PILLAR_ICON_MOTION[pillar.iconName];
            return (
              <RevealBlock
                key={pillar.number}
                delay={idx * 0.06}
                className="group rounded-xl border border-white/12 bg-white/[0.04] p-6 hover:bg-white/[0.07] hover:border-white/25 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <AnimatedIconFrame
                    delay={idx * 0.05}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#1D63DC]/25 text-[#93C5FD] transition-colors group-hover:bg-[#1D63DC]/40"
                  >
                    <Icon
                      className={`h-5 w-5 ${motionClass} transition-transform duration-200 group-hover:scale-110`}
                      aria-hidden="true"
                    />
                  </AnimatedIconFrame>
                  <span className="font-mono text-xs font-semibold tabular-nums text-blue-200/70">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/80">{pillar.description}</p>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
};
