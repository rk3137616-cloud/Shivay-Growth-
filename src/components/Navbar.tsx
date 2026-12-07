import { useState } from "react";
import { Menu, X, Zap, Mic } from "lucide-react";
import type { PageId } from "../data/studioData";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenAudit: () => void;
  onOpenVoice: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export function Navbar({
  activePage,
  onNavigate,
  onOpenAudit,
  onOpenVoice,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo Mark + Single-line Wordmark */}
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="inline-flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-8 h-8 shrink-0"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sgs-logo-grad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <rect
              x="1"
              y="1"
              width="30"
              height="30"
              rx="8"
              fill="#111216"
              stroke="url(#sgs-logo-grad)"
              strokeWidth="1.5"
            />
            <path
              d="M9 21.5L14 16.5L17.5 19L23 11.5"
              fill="none"
              stroke="url(#sgs-logo-grad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18.5 11.5H23V16"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Shivay Growth Studio</span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded ${
                  isActive
                    ? "text-white font-semibold"
                    : "hover:text-zinc-100"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 bg-amber-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenAudit}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Free Growth Audit</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2.5 rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111216] border-b border-zinc-800 px-4 pt-3 pb-5 space-y-1.5 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activePage === item.id
                  ? "bg-zinc-800 text-white"
                  : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800/80">
            <button
              type="button"
              onClick={() => handleNav("terms")}
              className="px-3 py-2.5 rounded-lg text-xs font-medium text-zinc-400 bg-zinc-900 hover:text-white transition-colors text-center"
            >
              Terms & Conditions
            </button>
            <button
              type="button"
              onClick={() => handleNav("legal")}
              className="px-3 py-2.5 rounded-lg text-xs font-medium text-zinc-400 bg-zinc-900 hover:text-white transition-colors text-center"
            >
              Legal & Privacy
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAudit();
              }}
              className="w-full py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Zap className="w-4 h-4" aria-hidden="true" />
              <span>Get Free Growth Audit</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenVoice();
              }}
              className="w-full py-3 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Mic className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>Talk to Live Voice Advisor</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
