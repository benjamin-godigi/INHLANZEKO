import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Droplets,
  Flower2,
  Home,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trees,
  Waves,
  Wind,
  Wrench,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/siteContent';
import { filterServices } from '../utils/siteLogic';
import { AnimatedHeadline, AnimatedIconFrame, RevealBlock } from './MotionPrimitives';

interface ServicesSectionProps {
  onEnquireService: (serviceName: string) => void;
}

const SERVICE_ICONS = {
  Home,
  Droplets,
  Waves,
  Flower2,
  Sparkles,
  Trees,
  Trash2,
  Scissors,
  Wind,
  Wrench,
  ShieldCheck,
};

const SERVICE_ICON_MOTION: Record<keyof typeof SERVICE_ICONS, string> = {
  Home: 'animate-icon-float',
  Droplets: 'animate-icon-float',
  Waves: 'animate-icon-wave',
  Flower2: 'animate-icon-sway',
  Sparkles: 'animate-icon-twinkle',
  Trees: 'animate-icon-sway',
  Trash2: 'animate-icon-sway',
  Scissors: 'animate-icon-sway',
  Wind: 'animate-icon-wave',
  Wrench: 'animate-icon-sway',
  ShieldCheck: 'animate-icon-pulse-soft',
};

const ServiceCard: React.FC<{
  service: ServiceItem;
  index: number;
  onEnquire: (serviceName: string) => void;
}> = ({ service, index, onEnquire }) => {
  const [imgError, setImgError] = useState(false);
  const Icon = SERVICE_ICONS[service.iconName];
  const iconMotion = SERVICE_ICON_MOTION[service.iconName];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.28), ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-[#1D63DC]/45 hover:shadow-[0_12px_28px_rgba(15,67,146,0.08)]"
    >
      {/* Visual Header (real photograph with clear Sample Visual label) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
        {!imgError ? (
          <>
            <img
              src={service.imageSrc}
              alt={service.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B1E3D]/45 to-transparent"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#0F4392] to-[#1D63DC] p-6 flex flex-col items-center justify-center text-white">
            <Icon className={`h-12 w-12 text-white/75 ${iconMotion}`} aria-hidden="true" />
            <p className="mt-2 font-display text-sm font-semibold">{service.title}</p>
          </div>
        )}
        <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-md border border-white/20 bg-[#071426]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm shadow-sm">
          Sample Visual
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        {/* Clean unboxed editorial metadata (zero-pill discipline) */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold tabular-nums text-[#0F4392]">
              {service.number}
            </span>
            <span aria-hidden="true">/</span>
            <span>{service.categoryLabel}</span>
          </div>
          <AnimatedIconFrame className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E8F1FD] text-[#0F4392] transition-colors group-hover:bg-[#1D63DC] group-hover:text-white">
            <Icon
              className={`h-4 w-4 ${iconMotion} transition-transform duration-200 group-hover:scale-110`}
              aria-hidden="true"
            />
          </AnimatedIconFrame>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0B1E3D] transition-colors group-hover:text-[#0F4392]">
          {service.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.description}</p>

        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
          {service.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2">
              <Check
                className="h-3.5 w-3.5 shrink-0 text-[#1D63DC] transition-transform duration-200 group-hover:scale-110 group-hover:text-[#0F4392]"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-1">
          <button
            type="button"
            onClick={() => onEnquire(service.title)}
            aria-label={`Enquire on WhatsApp about ${service.title}`}
            className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0F4392]/25 bg-[#F5F9FF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0F4392] hover:bg-[#0F4392] hover:text-white active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4392]"
          >
            <MessageCircle
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:scale-110 group-hover/btn:-rotate-6"
              aria-hidden="true"
            />
            <span>Enquire via WhatsApp</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onEnquireService }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices = useMemo(
    () => filterServices(SERVICES, activeCategory),
    [activeCategory]
  );

  return (
    <section id="services" className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <RevealBlock>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D63DC]">
                Our Professional Services
              </p>
            </RevealBlock>
            <AnimatedHeadline
              text="Eleven Essential Cleaning & Facility Maintenance Solutions."
              className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D] text-balance"
            />
            <RevealBlock delay={0.1}>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Practical, structured upkeep tailored for South African schools, clinics, offices, parks, and
                community spaces. Select any service below to prepare a direct WhatsApp enquiry.
              </p>
            </RevealBlock>
          </div>

          {/* Interactive Service Category Filter Bar */}
          <RevealBlock delay={0.14} className="self-start lg:self-auto">
            <div
              role="group"
              aria-label="Filter services by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    aria-pressed={isActive}
                    className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D63DC] ${
                      isActive
                        ? 'bg-[#0F4392] text-white shadow-sm'
                        : 'text-slate-700 hover:bg-white hover:text-[#0B1E3D]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </RevealBlock>
        </div>

        <RevealBlock delay={0.16} y={8}>
          <p className="mt-5 text-xs text-slate-500">
            Showing {visibleServices.length} of {SERVICES.length} services · Every image shown is a{' '}
            <strong className="font-semibold text-slate-700">Sample Visual</strong> representing illustrative
            South African service scenes until official client project photographs are provided.
          </p>
        </RevealBlock>

        {/* 11-Service Responsive Grid */}
        <div
          data-testid="services-grid"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          {visibleServices.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
              onEnquire={onEnquireService}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
