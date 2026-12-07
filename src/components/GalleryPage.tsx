import { useState } from "react";
import { Maximize2, X, ArrowRight } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "../data/studioData";

type GalleryFilter = "all" | "ad-creative" | "web-ui" | "social-post";

const FILTER_TABS: { id: GalleryFilter; label: string }[] = [
  { id: "all", label: "All Creatives" },
  { id: "ad-creative", label: "Ad Creatives" },
  { id: "web-ui", label: "Web & UI Design" },
  { id: "social-post", label: "Social Media Branding" },
];

interface GalleryPageProps {
  onWantSimilar: () => void;
}

function CreativeGraphic({ item }: { item: GalleryItem }) {
  if (item.category === "web-ui") {
    return (
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={item.accentFrom} />
            <stop offset="100%" stopColor={item.accentTo} />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill={`url(#grad-${item.id})`} />
        <rect
          x="24"
          y="22"
          width="272"
          height="136"
          rx="10"
          fill="#09090B"
          fillOpacity="0.82"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
        />
        <circle cx="42" cy="36" r="3.5" fill="#F59E0B" />
        <circle cx="54" cy="36" r="3.5" fill="#52525B" />
        <circle cx="66" cy="36" r="3.5" fill="#52525B" />
        <rect x="38" y="54" width="128" height="14" rx="3" fill="#F4F4F5" />
        <rect
          x="38"
          y="76"
          width="104"
          height="7"
          rx="2"
          fill="#A1A1AA"
          fillOpacity="0.7"
        />
        <rect
          x="38"
          y="90"
          width="90"
          height="7"
          rx="2"
          fill="#A1A1AA"
          fillOpacity="0.45"
        />
        <rect x="38" y="112" width="76" height="24" rx="6" fill="#F59E0B" />
        <rect
          x="184"
          y="54"
          width="94"
          height="84"
          rx="8"
          fill="#27272A"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
        />
        <path
          d="M196 120 L218 98 L234 110 L264 76"
          fill="none"
          stroke="#34D399"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (item.category === "social-post") {
    return (
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={item.accentFrom} />
            <stop offset="100%" stopColor={item.accentTo} />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill={`url(#grad-${item.id})`} />
        <rect
          x="36"
          y="24"
          width="104"
          height="132"
          rx="10"
          fill="#09090B"
          fillOpacity="0.85"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
        />
        <rect x="50" y="42" width="44" height="6" rx="2" fill="#F59E0B" />
        <rect x="50" y="60" width="76" height="10" rx="2" fill="#FFFFFF" />
        <rect x="50" y="76" width="60" height="10" rx="2" fill="#FFFFFF" fillOpacity="0.8" />
        <rect x="50" y="102" width="76" height="36" rx="6" fill="#27272A" />
        <rect
          x="158"
          y="34"
          width="126"
          height="112"
          rx="10"
          fill="#09090B"
          fillOpacity="0.72"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
        />
        <polyline
          points="174,118 198,96 220,104 246,72 268,62"
          fill="none"
          stroke="#34D399"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="268" cy="62" r="4.5" fill="#F59E0B" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 180"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${item.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={item.accentFrom} />
          <stop offset="100%" stopColor={item.accentTo} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#grad-${item.id})`} />
      <circle cx="260" cy="40" r="56" fill="#FFFFFF" fillOpacity="0.08" />
      <rect
        x="28"
        y="30"
        width="164"
        height="120"
        rx="12"
        fill="#09090B"
        fillOpacity="0.85"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
      />
      <rect x="46" y="50" width="52" height="7" rx="2" fill="#F59E0B" />
      <rect x="46" y="70" width="122" height="13" rx="3" fill="#FFFFFF" />
      <rect x="46" y="90" width="96" height="9" rx="2" fill="#A1A1AA" />
      <rect x="46" y="114" width="84" height="20" rx="5" fill="#6366F1" />
      <rect
        x="212"
        y="48"
        width="80"
        height="84"
        rx="10"
        fill="#09090B"
        fillOpacity="0.72"
        stroke="#FFFFFF"
        strokeOpacity="0.16"
      />
      <rect x="228" y="96" width="10" height="22" rx="2" fill="#6366F1" />
      <rect x="246" y="82" width="10" height="36" rx="2" fill="#818CF8" />
      <rect x="264" y="66" width="10" height="52" rx="2" fill="#F59E0B" />
    </svg>
  );
}

export function GalleryPage({ onWantSimilar }: GalleryPageProps) {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-medium text-indigo-400 tracking-wide mb-2">
            Creative Showcase
          </div>
          <h1
            className="font-heading font-extrabold text-white tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", textWrap: "balance" }}
          >
            Our Work & Creative Gallery
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            हमारे द्वारा डिज़ाइन किए गए हाई-कन्वर्टिंग Ad Creatives, वेबसाइट UI और सोशल
            मीडिया कैंपेन्स की एक झलक। (ज़ूम करने के लिए किसी भी कार्ड पर टैप करें)
          </p>
        </div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter creative gallery"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#111216] border border-zinc-800 mb-10"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-amber-500 text-zinc-950 font-bold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group text-left rounded-2xl overflow-hidden bg-[#111216] border border-zinc-800 hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-800">
                <CreativeGraphic item={item} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    {item.typeLabel}
                  </span>
                  <span className="font-mono text-xs font-bold text-amber-400">
                    {item.highlightStat}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-3.5 py-2 rounded-lg bg-white text-zinc-950 text-xs font-bold inline-flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h2 className="font-heading font-bold text-white text-base mb-1">
                  {item.title}
                </h2>
                <p className="text-xs text-zinc-400">{item.meta}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-heading"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-[#111216] border border-zinc-700 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full border-b border-zinc-800">
              <CreativeGraphic item={selectedItem} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedItem(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <div className="text-xs font-medium text-amber-400 mb-1">
                  {selectedItem.typeLabel} · {selectedItem.highlightStat}
                </div>
                <h3
                  id="lightbox-heading"
                  className="font-heading text-xl sm:text-2xl font-bold text-white"
                >
                  {selectedItem.lightboxTitle}
                </h3>
                <p className="text-xs text-zinc-300 mt-1">
                  {selectedItem.lightboxSubtitle}
                </p>
              </div>
            </div>

            <div className="p-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null);
                  onWantSimilar();
                }}
                className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Want Similar Results?</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs sm:text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
