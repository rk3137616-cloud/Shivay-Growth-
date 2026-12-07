import { useState } from "react";
import { CASE_STUDIES } from "../data/studioData";

type PortfolioFilter = "all" | "ads" | "seo" | "social";

const FILTER_TABS: { id: PortfolioFilter; label: string }[] = [
  { id: "all", label: "All Case Studies" },
  { id: "ads", label: "Paid Ads & ROAS" },
  { id: "seo", label: "SEO & Local Growth" },
  { id: "social", label: "Social Media & Web" },
];

export function PortfolioPage() {
  const [filter, setFilter] = useState<PortfolioFilter>("all");

  const visibleStudies =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === filter);

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-medium text-amber-400 tracking-wide mb-2">
            Proven Track Record
          </div>
          <h1
            className="font-heading font-extrabold text-white tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", textWrap: "balance" }}
          >
            Real Results & Case Studies
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            देखिए कैसे हमने अलग-अलग इंडस्ट्रीज़ के क्लाइंट्स के बिज़नेस को कई गुना बढ़ाया।
          </p>
        </div>

        {/* Segmented Filter Control */}
        <div
          role="tablist"
          aria-label="Filter case studies"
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

        {/* Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleStudies.map((study) => (
            <article
              key={study.id}
              className="p-7 sm:p-8 rounded-2xl bg-[#111216] border border-zinc-800 flex flex-col justify-between"
            >
              <div>
                {/* Unboxed metadata with typographic separator */}
                <div className="flex items-center gap-2 text-xs text-zinc-400 mb-4">
                  <span className="font-medium text-indigo-400">
                    {study.industry}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{study.duration}</span>
                </div>

                <h2 className="font-heading text-2xl font-bold text-white mb-3">
                  {study.headline}
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {study.summary}
                </p>
              </div>

              <div>
                {/* Metrics row separated by hairline borders (no nested card boxes) */}
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-zinc-800/80 mb-5">
                  {study.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-xs text-zinc-500 mb-1">{m.label}</div>
                      <div
                        className={`font-mono tabular-nums font-bold text-sm sm:text-base ${
                          m.highlight ? "text-emerald-400" : "text-white"
                        }`}
                      >
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-zinc-400 italic leading-relaxed">
                  &ldquo;{study.quote}&rdquo; —{" "}
                  <strong className="not-italic text-zinc-200">
                    {study.author}
                  </strong>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
