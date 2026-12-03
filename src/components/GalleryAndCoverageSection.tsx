import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Info,
  MapPin,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  COMPANY_INFO,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  SA_PROVINCES,
  type GalleryItem,
} from '../data/siteContent';
import { filterGallery } from '../utils/siteLogic';
import { AnimatedHeadline, RevealBlock } from './MotionPrimitives';

export const GalleryAndCoverageSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [sliderPosition, setSliderPosition] = useState<number>(52);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleGallery = useMemo(
    () => filterGallery(GALLERY_ITEMS, selectedCategory),
    [selectedCategory]
  );

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null && visibleGallery[lightboxIndex]
      ? visibleGallery[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleGallery.length) % visibleGallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleGallery.length]);

  return (
    <>
      {/* 8. Project Gallery */}
      <section id="gallery" className="bg-slate-50 py-16 sm:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <RevealBlock>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D63DC]">
                  Project Gallery (Demonstration Concept)
                </p>
              </RevealBlock>
              <AnimatedHeadline
                text="Visualising Clean, Well-Maintained South African Facilities."
                className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D] text-balance"
              />
              <RevealBlock delay={0.1}>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Explore illustrative scenes across school cleaning, roof and gutter maintenance, garden care,
                  grounds management, and drainage work. Click any photograph to inspect it in full detail.
                </p>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.14}>
              <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-[#E8F1FD]/70 px-4 py-3 text-xs text-[#0B1E3D] max-w-md">
                <Info
                  className="h-4 w-4 shrink-0 text-[#0F4392] mt-0.5 animate-icon-pulse-soft"
                  aria-hidden="true"
                />
                <span>
                  Every photograph below is clearly marked as a <strong>Sample Visual</strong> to preview the
                  website layout until verified client site photographs are supplied.
                </span>
              </div>
            </RevealBlock>
          </div>

          {/* Interactive Gallery Category Filter */}
          <RevealBlock delay={0.16} y={10}>
            <div
              role="group"
              aria-label="Filter gallery by work category"
              className="mt-8 flex flex-wrap items-center gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    aria-pressed={isActive}
                    className={`rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D63DC] ${
                      isActive
                        ? 'border-[#0F4392] bg-[#0F4392] text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#1D63DC]/40 hover:text-[#0F4392]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          {/* Responsive Masonry-Inspired Editorial Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleGallery.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white ${
                  selectedCategory === 'All' ? item.aspectClass : 'aspect-[4/3]'
                }`}
              >
                {!failedImages[item.id] ? (
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#0F4392] to-[#1D63DC] p-6 flex items-center justify-center text-white text-sm font-semibold">
                    {item.title}
                  </div>
                )}

                <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-md border border-white/20 bg-[#071426]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm shadow-sm">
                  Sample Visual
                </span>

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/88 via-[#071426]/25 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-blue-200">
                      {item.category} · Sample Visual
                    </p>
                    <h3 className="mt-0.5 font-display text-base sm:text-lg font-bold text-white truncate">
                      {item.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open lightbox for ${item.title}`}
                    className="group/expand inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/95 text-[#0B1E3D] hover:bg-[#1D63DC] hover:text-white active:scale-95 transition-all shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Expand
                      className="h-4 w-4 transition-transform duration-200 group-hover/expand:scale-110 group-hover/expand:rotate-3"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive Before-and-After Maintenance Comparison */}
          <RevealBlock delay={0.1} className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D63DC]">
                  Sample Visual · Before &amp; After Comparison
                </p>
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#0B1E3D]">
                  Drainage Clearance &amp; Maintained School Grounds Preview
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Drag the comparison slider to preview courtyard drain clearing alongside clean, well-kept school
                  walkways. Both photographs are Sample Visuals.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-500">
                <SlidersHorizontal
                  className="h-4 w-4 text-[#1D63DC] animate-icon-wave"
                  aria-hidden="true"
                />
                <span>Comparison Split: {sliderPosition}%</span>
              </div>
            </div>

            <div className="mt-6 relative overflow-hidden rounded-xl border border-slate-200 select-none bg-slate-900">
              <div className="relative h-72 sm:h-96 w-full">
                {/* AFTER Layer (Clean Maintained School Grounds) */}
                <div className="absolute inset-0">
                  <img
                    src="/src/assets/images/about_school_care_team_1796308650213.jpg"
                    alt="After maintenance sample visual: clean brick South African school walkway tended by uniformed staff"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071426]/65 via-transparent to-[#071426]/80"
                    aria-hidden="true"
                  />
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="rounded-md border border-white/20 bg-[#0F4392]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
                      After · Sample Visual
                    </span>
                  </div>
                  <p className="absolute bottom-4 right-4 max-w-xs text-right text-xs font-medium text-white drop-shadow">
                    Clean, safe walkways &amp; unobstructed stormwater flow across school grounds
                  </p>
                </div>

                {/* BEFORE Layer (Clipped by sliderPosition% — Debris & Silt Clearing) */}
                <div
                  className="absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <img
                    src="/src/assets/images/service_drain_maintenance_1796308650014.jpg"
                    alt="Before clearance sample visual: maintenance crew clearing wet leaves and silt from a school drainage channel"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071426]/65 via-transparent to-[#071426]/80"
                    aria-hidden="true"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-md border border-amber-300/40 bg-[#071426]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-amber-200 backdrop-blur-sm">
                      Before · Sample Visual
                    </span>
                  </div>
                  <p className="absolute bottom-4 left-4 max-w-xs text-left text-xs font-medium text-amber-100 drop-shadow">
                    Accumulated leaves, silt &amp; debris being cleared from institutional drains
                  </p>
                </div>

                {/* Vertical Divider Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                  style={{ left: `${sliderPosition}%` }}
                  aria-hidden="true"
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-9 w-9 rounded-full border-2 border-white bg-[#0F4392] text-white flex items-center justify-center shadow-md">
                    <SlidersHorizontal className="h-4 w-4 animate-icon-pulse-soft" />
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 flex items-center gap-4">
                <label htmlFor="before-after-range" className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                  Adjust Preview:
                </label>
                <input
                  id="before-after-range"
                  type="range"
                  min={10}
                  max={90}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="w-full accent-[#0F4392] cursor-pointer"
                />
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${activeLightboxItem.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/90 p-4 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B1E3D] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
                <div>
                  <p className="text-xs text-blue-200">
                    {activeLightboxItem.category} · Sample Visual
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white">
                    {activeLightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image lightbox"
                  className="group inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-black">
                <img
                  src={activeLightboxItem.imageSrc}
                  alt={activeLightboxItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
                <span className="pointer-events-none absolute top-3 left-3 rounded-md border border-white/20 bg-[#071426]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
                  Sample Visual
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 px-5 py-4">
                <p className="text-xs sm:text-sm text-blue-100">{activeLightboxItem.caption}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + visibleGallery.length) % visibleGallery.length
                      )
                    }
                    aria-label="Previous gallery image"
                    className="group inline-flex h-10 items-center gap-1 rounded-lg border border-white/20 px-3 text-xs font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % visibleGallery.length
                      )
                    }
                    aria-label="Next gallery image"
                    className="group inline-flex h-10 items-center gap-1 rounded-lg border border-white/20 px-3 text-xs font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 9. Service Coverage */}
      <section id="coverage" className="bg-white py-16 sm:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <RevealBlock>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D63DC]">
                  Service Coverage
                </p>
              </RevealBlock>
              <AnimatedHeadline
                text="Serving Communities Across South Africa."
                className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D] text-balance"
              />
              <RevealBlock delay={0.1}>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {COMPANY_INFO.legalName} is based in <strong>Umzinto, KwaZulu-Natal</strong>, and welcomes
                  service enquiries nationwide from schools, public institutions, clinics, commercial offices, and
                  community facilities across all nine provinces.
                </p>
              </RevealBlock>

              <RevealBlock delay={0.14} className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-5 w-5 text-[#0F4392] shrink-0 mt-0.5 animate-icon-pin-bob"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-[#0B1E3D]">
                      Home Operations Base: Umzinto, KwaZulu-Natal
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">
                      {COMPANY_INFO.municipality} · Nationwide project enquiries coordinated directly from our
                      KwaZulu-Natal base.
                    </p>
                  </div>
                </div>
              </RevealBlock>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {SA_PROVINCES.map((prov, idx) => (
                  <RevealBlock
                    key={prov.name}
                    delay={idx * 0.03}
                    y={10}
                    className={`rounded-lg border px-3.5 py-2.5 transition-colors hover:border-[#1D63DC]/45 ${
                      prov.isHome
                        ? 'border-[#0F4392] bg-[#E8F1FD]'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <p
                      className={`font-display text-xs sm:text-sm font-bold ${
                        prov.isHome ? 'text-[#0F4392]' : 'text-[#0B1E3D]'
                      }`}
                    >
                      {prov.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{prov.role}</p>
                  </RevealBlock>
                ))}
              </div>
            </div>

            {/* KZN Operations Base & Nationwide Dispatch Photo Card */}
            <RevealBlock delay={0.14} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  <img
                    src="/src/assets/images/service_grass_cutting_1796312426920.jpg"
                    alt="Black South African grounds maintenance crew working on a green school field surrounded by KwaZulu-Natal coastal hills"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-[#071426]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="pointer-events-none absolute top-3 left-3 rounded-md border border-white/20 bg-[#071426]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
                    Sample Visual
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-blue-200 font-mono tabular-nums">
                      <span>Umzinto, KwaZulu-Natal</span>
                      <span>30.30° S, 30.66° E</span>
                    </div>
                    <p className="mt-1 font-display text-base sm:text-lg font-bold text-white">
                      Coordinated from Umzinto · Serving All Nine Provinces
                    </p>
                  </div>
                </div>
                <div className="bg-slate-50 px-5 py-3.5 border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-600">
                  <span>Sample Visual · South African school &amp; regional operations setting</span>
                  <span className="font-mono font-semibold tabular-nums text-[#0F4392] whitespace-nowrap">
                    9 Provinces
                  </span>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
};
