import type { PageId } from "../data/studioData";

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenAudit: () => void;
  onOpenVoice: () => void;
}

export function Footer({ onNavigate, onOpenAudit, onOpenVoice }: FooterProps) {
  return (
    <footer className="bg-[#09090B] border-t border-zinc-800/80 pt-14 pb-8 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-800/80">
          <div className="md:col-span-6 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="font-heading text-lg font-bold tracking-tight text-white hover:text-amber-400 transition-colors"
            >
              Shivay Growth Studio
            </button>
            <p className="text-zinc-400 text-sm max-w-md leading-relaxed">
              आपके बिज़नेस को डिजिटल दुनिया में तेज़ी से स्केल करने वाला भरोसेमंद ग्रोथ
              पार्टनर। Performance Ads, SEO, Social Media और High-Converting Websites।
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-zinc-500">
              <span>hello@shivaygrowthstudio.in</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">+91 98765 43210</span>
              <span aria-hidden="true">·</span>
              <span>Mon – Sat · 10:00 AM – 7:00 PM IST</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-heading font-semibold text-white text-sm mb-3">
              Quick Pages
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("services")}
                  className="hover:text-white transition-colors"
                >
                  Services & Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("portfolio")}
                  className="hover:text-white transition-colors"
                >
                  Portfolio & Case Studies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("gallery")}
                  className="hover:text-white transition-colors"
                >
                  Creative Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("contact")}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-semibold text-white text-sm mb-3 font-heading">
              Strategy & Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="text-amber-400 hover:text-amber-300 font-semibold transition-colors"
                >
                  Free Knowledge Audit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenVoice}
                  className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
                >
                  Live Voice Growth Advisor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("terms")}
                  className="hover:text-white transition-colors"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("legal")}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy & Legal
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-zinc-500 gap-2">
          <div>© 2026 Shivay Growth Studio. All Rights Reserved.</div>
          <div>Performance-First Digital Marketing Agency · India</div>
        </div>
      </div>
    </footer>
  );
}
