import { useState } from "react";
import { Mic, MessageCircle } from "lucide-react";
import {
  AGENCY_CONTACT,
  type AuditContext,
  type PageId,
} from "./data/studioData";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { ServicesPage } from "./components/ServicesPage";
import { PortfolioPage } from "./components/PortfolioPage";
import { GalleryPage } from "./components/GalleryPage";
import { ContactPage } from "./components/ContactPage";
import { LegalPage, TermsPage } from "./components/LegalPages";
import { AuditModal } from "./components/AuditModal";
import { VoiceConsultantModal } from "./components/VoiceConsultantModal";

export default function App() {
  const [activePage, setActivePage] = useState<PageId>("home");
  const [preselectedService, setPreselectedService] = useState<string>("");
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [voiceAuditContext, setVoiceAuditContext] =
    useState<AuditContext | null>(null);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookService = (serviceName: string) => {
    setPreselectedService(serviceName);
    navigateTo("contact");
  };

  const handleOpenVoicePlain = () => {
    setVoiceAuditContext(null);
    setVoiceModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-zinc-100 font-sans antialiased">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenAudit={() => setAuditModalOpen(true)}
        onOpenVoice={handleOpenVoicePlain}
      />

      <main className="flex-grow pt-16">
        {activePage === "home" && (
          <HomePage
            onNavigate={navigateTo}
            onOpenAudit={() => setAuditModalOpen(true)}
            onOpenVoice={handleOpenVoicePlain}
          />
        )}
        {activePage === "services" && (
          <ServicesPage onBookService={handleBookService} />
        )}
        {activePage === "portfolio" && <PortfolioPage />}
        {activePage === "gallery" && (
          <GalleryPage onWantSimilar={() => navigateTo("contact")} />
        )}
        {activePage === "contact" && (
          <ContactPage preselectedService={preselectedService} />
        )}
        {activePage === "terms" && <TermsPage />}
        {activePage === "legal" && <LegalPage />}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenAudit={() => setAuditModalOpen(true)}
        onOpenVoice={handleOpenVoicePlain}
      />

      {/* Compact Sticky Quick Actions (stays well within 15% mobile sticky cap) */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleOpenVoicePlain}
          aria-label="Talk to Live Voice Advisor"
          className="h-11 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-xl shadow-black/40 inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
        >
          <Mic className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Live Voice Advisor</span>
        </button>

        <a
          href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=Hello%20Shivay%20Growth%20Studio!%20I%20visited%20your%20website%20and%20want%20to%20discuss%20digital%20marketing%20services.`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-11 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-black/40 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>

      <AuditModal
        open={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        onOpenVoiceWithContext={(context) => {
          setVoiceAuditContext(context);
          setVoiceModalOpen(true);
        }}
      />

      <VoiceConsultantModal
        open={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        auditContext={voiceAuditContext}
        autoStart
      />
    </div>
  );
}
