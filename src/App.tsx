import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutAndWhySection, WhyChooseSection } from './components/AboutAndWhySection';
import { ContactAndFooterSection } from './components/ContactAndFooterSection';
import {
  DesignerContactModal,
  FloatingWhatsAppButton,
  WhatsAppPreviewModal,
} from './components/DemoModals';
import { GalleryAndCoverageSection } from './components/GalleryAndCoverageSection';
import { HeaderChrome } from './components/HeaderChrome';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { DEMO_CONFIG } from './data/siteContent';
import { buildWhatsAppHref } from './utils/siteLogic';

export default function App() {
  const [designerModalOpen, setDesignerModalOpen] = useState(false);
  const [whatsAppState, setWhatsAppState] = useState<{
    open: boolean;
    serviceName?: string;
  }>({ open: false });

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
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-clip">
        {/* Sections 1 & 2: Demo Announcement Banner + Sticky Navigation */}
        <HeaderChrome onOpenDesignerModal={() => setDesignerModalOpen(true)} />

        <main className="flex-1">
          {/* Sections 3 & 5: Hero Section + Trust & Credibility Highlights */}
          <HeroSection onOpenWhatsApp={handleOpenWhatsApp} />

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
    </MotionConfig>
  );
}
