import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Film,
  Globe,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { COMPANY_INFO, DEMO_CONFIG } from '../data/siteContent';
import {
  buildDesignerWhatsAppHref,
  DEMO_VIDEO_CHAPTERS,
  DEMO_VIDEO_DURATION_SEC,
  formatVideoClock,
  getActiveVideoCaption,
  getActiveVideoChapter,
} from '../utils/siteLogic';
import { BrandMark } from './BrandMark';
import { AnimatedHeadline, RevealBlock } from './MotionPrimitives';

interface DemoVideoPageProps {
  onBackToWebsite: () => void;
}

const VALUE_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Instant Institutional Trust',
    detail:
      'Features your official logo icon, CIPC Reg. No. 2026/917277/07, and "Keeping Schools Safe." front and centre for principals and procurement officers.',
  },
  {
    icon: Sparkles,
    title: 'All 11 Services Built to Enquire',
    detail:
      'Every service — from roof gutters and JoJo tanks to blocked drains and groundskeeping — has its own card and direct WhatsApp enquiry trigger.',
  },
  {
    icon: Smartphone,
    title: 'Fast Mobile & WhatsApp Speed',
    detail:
      'Principals and facility managers viewing on their phones can inspect work samples and message your team in one tap.',
  },
  {
    icon: Globe,
    title: 'Umzinto KZN & Google Ready',
    detail:
      'Structured headings, metadata, Umzinto Google Maps linkage, and nationwide province coverage built to rank on Google Search.',
  },
] as const;

export const DemoVideoPage: React.FC<DemoVideoPageProps> = ({ onBackToWebsite }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(DEMO_VIDEO_DURATION_SEC);
  const [videoError, setVideoError] = useState(false);

  const designerWhatsAppHref = buildDesignerWhatsAppHref(DEMO_CONFIG.designerWhatsappNumber);

  const activeChapter = getActiveVideoChapter(currentTime);
  const activeCaption = getActiveVideoCaption(currentTime);
  const progressPct = Math.min(100, Math.max(0, (currentTime / (duration || 36)) * 100));

  const togglePlayPause = async () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused || el.ended) {
      try {
        await el.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const next = !el.muted;
    el.muted = next;
    setIsMuted(next);
  };

  const handleJumpToChapter = async (startSec: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = startSec;
    setCurrentTime(startSec);
    try {
      await el.play();
    } catch {
      // Allow silent seek if autoplay prevented
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#071426] text-white overflow-x-clip">
      {/* Top Presentation Chrome */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071426]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToWebsite}
              className="group inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 active:scale-[0.98] transition-all cursor-pointer shrink-0"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Live Website</span>
            </button>

            <div className="hidden sm:flex items-center gap-2.5 min-w-0">
              <BrandMark size={30} variant="badge" />
              <div className="min-w-0">
                <p className="font-display text-xs font-bold text-white truncate">
                  {COMPANY_INFO.shortName} · Client Video Showcase
                </p>
                <p className="text-[11px] text-blue-200/80 truncate">
                  Reg. {COMPANY_INFO.registrationNumber} · Umzinto, KZN
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/media/inhlanzeko-demo.mp4"
              download="INHLANZEKO-Website-Demo.mp4"
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-blue-100 hover:bg-white/15 transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download MP4</span>
            </a>

            {designerWhatsAppHref && (
              <a
                href={designerWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F2B749] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#0B1E3D] hover:bg-[#f7c86d] active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Make It Official</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Theatre Hero & Synced Beat Player */}
        <section className="relative overflow-hidden py-8 sm:py-12 border-b border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(29,99,220,0.34),_transparent_62%)]"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto">
              <RevealBlock immediate delay={0.04}>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F2B749]">
                  <Film className="h-4 w-4 animate-icon-pulse-soft" aria-hidden="true" />
                  <span>Exclusive 36-Second Product Demo</span>
                </p>
              </RevealBlock>

              <AnimatedHeadline
                as="h1"
                immediate
                delay={0.08}
                text="See How INHLANZEKO Looks & Converts Online."
                className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-white leading-[1.08] text-balance"
              />

              <RevealBlock immediate delay={0.18}>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-blue-100/90 max-w-2xl mx-auto">
                  Press play below for a beat-synced walkthrough of the new{' '}
                  <strong className="text-white">{COMPANY_INFO.legalName}</strong> website concept — complete with
                  captions, live service flows, and mobile readiness.
                </p>
              </RevealBlock>
            </div>

            {/* Cinema Video Stage */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 mx-auto max-w-4xl rounded-2xl border border-white/15 bg-[#0B1E3D]/90 p-2.5 sm:p-3.5 shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
            >
              <div className="relative overflow-hidden rounded-xl bg-black aspect-video">
                {!videoError ? (
                  <video
                    ref={videoRef}
                    controls
                    playsInline
                    preload="metadata"
                    poster="/media/inhlanzeko-demo-poster.jpg"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) => {
                      if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
                        setDuration(e.currentTarget.duration);
                      }
                    }}
                    onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
                    onError={() => setVideoError(true)}
                    className="h-full w-full object-contain bg-[#071426]"
                  >
                    <source src="/media/inhlanzeko-demo.mp4" type="video/mp4" />
                    Your browser does not support HTML5 video playback.
                  </video>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-[#0B1E3D]">
                    <Film className="h-12 w-12 text-[#F2B749]" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-bold text-white">
                      Demo Video File Unavailable
                    </p>
                    <p className="mt-1 text-xs text-blue-200 max-w-md">
                      Download the video directly or refresh the page to reload the stream.
                    </p>
                  </div>
                )}
              </div>

              {/* Interactive Playback & Live Synced Caption Strip */}
              <div className="mt-3 rounded-xl border border-white/10 bg-[#071426]/85 p-3.5 sm:p-4">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10 mb-3.5">
                  <div
                    className="h-full bg-gradient-to-r from-[#1D63DC] via-[#3B82F6] to-[#F2B749] transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1D63DC] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#2572F2] active:scale-[0.98] transition-all cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-4 w-4" aria-hidden="true" />
                          <span>Pause Demo</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                          <span>{currentTime > 0.5 ? 'Resume Demo' : 'Play With Sound'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute beat audio' : 'Mute beat audio'}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-blue-100 hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="h-4 w-4 text-amber-300" aria-hidden="true" />
                          <span>Muted</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4 text-[#F2B749]" aria-hidden="true" />
                          <span>Beat On</span>
                        </>
                      )}
                    </button>

                    <span className="font-mono text-xs tabular-nums text-blue-200 px-2">
                      {formatVideoClock(currentTime)} / {formatVideoClock(duration)}
                    </span>

                    <a
                      href="/media/inhlanzeko-demo.mp4"
                      download="INHLANZEKO-Website-Demo.mp4"
                      className="md:hidden inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-blue-100 hover:bg-white/15"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Save MP4</span>
                    </a>
                  </div>

                  {/* Live Synced Caption Readout */}
                  <div
                    aria-live="polite"
                    className="flex-1 lg:text-right border-t lg:border-t-0 pt-3 lg:pt-0 border-white/10"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F2B749]">
                      {activeCaption.kicker}
                    </p>
                    <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-white">
                      {activeCaption.text}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Beat-Synced Chapter Jump Grid */}
            <div className="mt-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2B749]">
                    Interactive Beat-Synced Chapters
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    Jump Straight to Any Feature Highlight
                  </h2>
                </div>
                <p className="text-xs text-blue-200/80">
                  Click any chapter below to seek and play from that beat
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {DEMO_VIDEO_CHAPTERS.map((chapter) => {
                  const isActive = activeChapter.id === chapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleJumpToChapter(chapter.startSec)}
                      className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#F2B749] bg-[#0F4392]/60 shadow-[0_8px_24px_rgba(29,99,220,0.35)]'
                          : 'border-white/12 bg-white/[0.04] hover:bg-white/[0.09] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            isActive ? 'text-[#F2B749]' : 'text-blue-300'
                          }`}
                        >
                          {chapter.number} · {formatVideoClock(chapter.startSec)}
                        </span>
                        <Play
                          className={`h-3.5 w-3.5 ${
                            isActive ? 'text-[#F2B749] fill-current' : 'text-blue-200/60'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 font-display text-sm font-bold text-white">{chapter.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-blue-100/80">{chapter.summary}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Value Highlights Section */}
        <section className="bg-white text-slate-900 py-14 sm:py-20 border-b border-slate-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1D63DC]">
                  Why This Website Wins More Contracts
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D]">
                  Built to Help INHLANZEKO Stand Out Across Umzinto &amp; South Africa.
                </h2>
              </div>
              <button
                type="button"
                onClick={onBackToWebsite}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F4392] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D63DC] transition-colors cursor-pointer shrink-0"
              >
                <span>Open Full Interactive Website</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {VALUE_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F1FD] text-[#0F4392]">
                        <Icon className="h-5 w-5 animate-icon-pulse-soft" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-base font-bold text-[#0B1E3D]">{item.title}</h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1E3D] text-blue-200/80 border-t border-white/10 py-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>
            Presentation Concept for {COMPANY_INFO.legalName} · Reg. {COMPANY_INFO.registrationNumber}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToWebsite}
              className="font-semibold text-white hover:text-[#F2B749] underline underline-offset-4 cursor-pointer"
            >
              View Live Website Demo
            </button>
            {designerWhatsAppHref && (
              <a
                href={designerWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F2B749] hover:underline"
              >
                Designer WhatsApp ({DEMO_CONFIG.designerPhonePlaceholder})
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
