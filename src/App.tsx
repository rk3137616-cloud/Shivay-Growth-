import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom";
import { Mic, MessageCircle } from "lucide-react";
import { AGENCY_CONTACT, type AuditContext, type PageId } from "./data/studioData";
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

const PATH_TO_PAGE_ID: Record<string, PageId> = {
  "/": "home",
  "/services": "services",
  "/portfolio": "portfolio",
  "/gallery": "gallery",
  "/contact": "contact",
  "/terms": "terms",
  "/legal": "legal",
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [preselectedService, setPreselectedService] = useState<string>("");
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [voiceAuditContext, setVoiceAuditContext] = useState<AuditContext | null>(null);

  const activePage = PATH_TO_PAGE_ID[location.pathname] || "home";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const navigateTo = (page: PageId) => {
    const path =
      Object.keys(PATH_TO_PAGE_ID).find((key) => PATH_TO_PAGE_ID[key] === page) || "/";
    navigate(path);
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
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onNavigate={navigateTo}
                onOpenAudit={() => setAuditModalOpen(true)}
                onOpenVoice={handleOpenVoicePlain}
              />
            }
          />
          <Route
            path="/services"
            element={<ServicesPage onBookService={handleBookService} />}
          />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route
            path="/gallery"
            element={<GalleryPage onWantSimilar={() => navigateTo("contact")} />}
          />
          <Route
            path="/contact"
            element={<ContactPage preselectedService={preselectedService} />}
          />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenAudit={() => setAuditModalOpen(true)}
        onOpenVoice={handleOpenVoicePlain}
      />

      {/* Compact Sticky Quick Actions */}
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
