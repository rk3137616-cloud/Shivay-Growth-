import { useState } from "react";
import { X, CheckCircle2, Sparkles, MessageCircle, Mic, RotateCcw } from "lucide-react";
import {
  AGENCY_CONTACT,
  KNOWLEDGE_RECOMMENDATIONS,
  type AuditContext,
  type AuditGoal,
} from "../data/studioData";

interface AuditModalProps {
  open: boolean;
  onClose: () => void;
  onOpenVoiceWithContext: (context: AuditContext) => void;
}

export function AuditModal({
  open,
  onClose,
  onOpenVoiceWithContext,
}: AuditModalProps) {
  const [brand, setBrand] = useState("");
  const [url, setUrl] = useState("");
  const [goal, setGoal] = useState<AuditGoal>("leads");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand.trim() || !url.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setBrand("");
    setUrl("");
    setGoal("leads");
    setPhone("");
  };

  const recommendations = KNOWLEDGE_RECOMMENDATIONS[goal];
  const whatsappText = encodeURIComponent(
    `Hi Shivay Growth Studio! I just completed the Free Knowledge Audit.\nBrand: ${brand}\nHandle/URL: ${url}\nGoal: ${recommendations.label}\nPhone: ${phone}\nPlease send my detailed audit report!`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#111216] border border-zinc-700 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close audit modal"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div>
            <div className="text-xs font-semibold text-amber-400 mb-2">
              Expert Knowledge Audit
            </div>
            <h2
              id="audit-modal-title"
              className="font-heading text-2xl font-extrabold text-white mb-2"
            >
              Get Your Free Growth Audit
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mb-6 leading-relaxed">
              अपनी डिटेल्स भरें और तुरंत जानें कि आपके बिज़नेस में कहाँ ग्रोथ की गुंजाइश है।
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="audit-brand"
                  className="block text-xs font-medium text-zinc-300 mb-1.5"
                >
                  Brand / Business Name *
                </label>
                <input
                  id="audit-brand"
                  type="text"
                  required
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g. Royal Jewellers"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="audit-url"
                  className="block text-xs font-medium text-zinc-300 mb-1.5"
                >
                  Website URL or Instagram Handle *
                </label>
                <input
                  id="audit-url"
                  type="text"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="e.g. @yourbrand or www.yourbrand.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="audit-goal"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Primary Growth Goal *
                  </label>
                  <select
                    id="audit-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value as AuditGoal)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
                  >
                    <option value="leads">More High-Quality Leads</option>
                    <option value="sales">E-Commerce Online Sales</option>
                    <option value="seo">Google Top Ranking (SEO)</option>
                    <option value="social">Instagram Followers & Reels</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="audit-phone"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="audit-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Generate Instant Knowledge Audit</span>
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs mb-2">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Instant Audit Generated · {recommendations.label}</span>
            </div>
            <h2
              id="audit-modal-title"
              className="font-heading text-xl sm:text-2xl font-extrabold text-white mb-1"
            >
              Custom Audit for {brand}
            </h2>
            <p className="text-xs text-zinc-400 mb-5">
              आपके चुने गए लक्ष्य के आधार पर हमारे एक्सपर्ट्स की 4-स्टेप रेकमेंडेशन:
            </p>

            <div className="divide-y divide-zinc-800/80 border-y border-zinc-800/80 mb-5">
              {recommendations.steps.map((step, idx) => (
                <div key={step.title} className="py-3 text-xs sm:text-sm">
                  <div className="font-semibold text-white mb-0.5">
                    <span className="font-mono text-amber-400 mr-1.5">
                      0{idx + 1}.
                    </span>
                    {step.title}
                  </div>
                  <p className="text-zinc-400 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Get Full PDF Report on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Re-Check</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenVoiceWithContext({
                    brand,
                    url,
                    goalLabel: recommendations.label,
                  });
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/30 text-indigo-300 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Discuss This Growth Plan with Voice Advisor</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
