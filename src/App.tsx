import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutAndWhySection, WhyChooseSection } from './components/AboutAndWhySection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import {
  DesignerContactModal,
  FloatingWhatsAppButton,
  WhatsAppPreviewModal,
} from './components/DemoModals';
import { DemoVideoPage } from './components/DemoVideoPage';
import { GalleryAndCoverageSection } from './components/GalleryAndCoverageSection';
import { HeaderChrome } from './components/HeaderChrome';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { DEMO_CONFIG } from './data/siteContent';
import {
  buildWhatsAppHref,
  type PageMode,
  resolvePageModeFromLocation,
} from './utils/siteLogic';

export default function App() {
  const [pageMode, setPageMode] = useState<PageMode>(() => {
    if (typeof window === 'undefined') {
      return 'website';
    }
    return resolvePageModeFromLocation(
      window.location.search,
      window.location.hash,
      window.location.pathname
    );
  });
  const [designerModalOpen, setDesignerModalOpen] = useState(false);
  const [whatsAppState, setWhatsAppState] = useState<{
    open: boolean;
    serviceName?: string;
  }>({ open: false });

  useEffect(() => {
    const syncFromLocation = () => {
      setPageMode(
        resolvePageModeFromLocation(
          window.location.search,
          window.location.hash,
          window.location.pathname
        )
      );
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigateToMode = (nextMode: PageMode) => {
    setPageMode(nextMode);
    if (typeof window !== 'undefined') {
      const targetUrl = nextMode === 'demo-video' ? '/?page=demo-video' : '/';
      window.history.pushState({}, '', targetUrl);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleOpenWhatsApp = (serviceName?: string) => {
    const liveHref = buildWhatsAppHref(DEMO_CONFIG.whatsappNumberDigits, serviceName);
    if (liveHref) {
      window.open(liveHref, '_blank', 'noopener,noreferrer');
      return;
    }
    setWhatsAppState({ open: true, serviceName });
  };

  return (
    <MotionConfig reducedMotion="user">
      {pageMode === 'demo-video' ? (
        <DemoVideoPage onBackToWebsite={() => navigateToMode('website')} />
      ) : (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-clip">
          {/* Sections 1 & 2: Demo Announcement Banner + Sticky Navigation */}
          <HeaderChrome
            onOpenDesignerModal={() => setDesignerModalOpen(true)}
            onOpenVideoPage={() => navigateToMode('demo-video')}
          />

          <main className="flex-1">
            {/* Sections 3 & 5: Hero Section + Trust & Credibility Highlights */}
            <HeroSection
              onOpenWhatsApp={handleOpenWhatsApp}
              onOpenVideoPage={() => navigateToMode('demo-video')}
            />

            {/* Section 4: About the Company */}
            <AboutAndWhySection />

            {/* Section 6: Our 11 Professional Services */}
            <ServicesSection onEnquireService={(serviceName) => handleOpenWhatsApp(serviceName)} />

            {/* Section 7: Why Choose INHLANZEKO */}
            <WhyChooseSection />

            {/* Sections 8 & 9: Project Gallery + Service Coverage */}
            <GalleryAndCoverageSection />

            {/* Sections 10 & 11: Contact Form + Footer & Demo Disclaimer */}
            <ContactAndFooterSection
              onOpenWhatsApp={handleOpenWhatsApp}
              onOpenDesignerModal={() => setDesignerModalOpen(true)}
              onOpenVideoPage={() => navigateToMode('demo-video')}
            />
          </main>

          <FloatingWhatsAppButton onClick={() => handleOpenWhatsApp()} />

          <DesignerContactModal
            open={designerModalOpen}
            onClose={() => setDesignerModalOpen(false)}
          />

          <WhatsAppPreviewModal
            open={whatsAppState.open}
            serviceName={whatsAppState.serviceName}
            onClose={() => setWhatsAppState({ open: false })}
          />
        </div>
      )}
    </MotionConfig>
  );
}
