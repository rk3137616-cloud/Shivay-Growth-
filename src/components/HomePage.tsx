import { useState } from "react";
import { ArrowRight, ChevronDown, Mic, Zap, ArrowUpRight } from "lucide-react";
import {
  CASE_STUDIES,
  FAQS,
  HERO_STATS,
  WHY_PARTNER_PILLARS,
  type PageId,
} from "../data/studioData";

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenAudit: () => void;
  onOpenVoice: () => void;
}

export function HomePage({
  onNavigate,
  onOpenAudit,
  onOpenVoice,
}: HomePageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const featuredCase = CASE_STUDIES[0];

  return (
    <div>
      {/* Hero Section */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-zinc-800/80">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Dominant Copy & Primary CTA */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-xs sm:text-sm font-medium text-amber-400 tracking-wide mb-4">
                India&apos;s Performance-First Digital Marketing Agency · Full-Stack Growth Partner
              </div>

              <h1
                className="font-heading font-extrabold tracking-tight text-white leading-[1.1] mb-6"
                style={{
                  fontSize: "clamp(2.25rem, 4vw, 3.75rem)",
                  textWrap: "balance",
                }}
              >
                Turn Clicks Into Customers with{" "}
                <span className="text-amber-400">Shivay Growth Studio</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-8">
                हम सिर्फ लाइक्स और व्यूज नहीं बढ़ाते—हम डेटा-आधारित एडवरटाइजिंग, SEO और
                हाई-कन्वर्टिंग फनल्स के ज़रिए आपके बिज़नेस की असली सेल्स और रेवेन्यू बढ़ाते हैं।
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>Get Free Growth Audit</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenVoice}
                  className="px-5 py-3.5 rounded-xl bg-[#111216] hover:bg-zinc-800 border border-zinc-700 text-white font-semibold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Mic className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                  <span>Talk to Live Voice Advisor</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate("services")}
                  className="px-4 py-3.5 text-zinc-300 hover:text-white font-medium text-sm transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Column: Live Voice Strategist & Growth Engine Panel */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl bg-[#111216] border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 pb-4 border-b border-zinc-800/80">
                    <span className="font-medium text-zinc-200">
                      Real-Time Voice Growth Strategist
                    </span>
                    <span className="font-mono text-indigo-400">
                      Hindi · English · Hinglish
                    </span>
                  </div>

                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mt-5 mb-3">
                    Ask About Your Ad Budget, SEO, or Funnel Strategy Live
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    अपने बिज़नेस के लिए सही मार्केटिंग प्लान, Meta/Google Ads ROI या SEO रोडमैप के
                    बारे में हमारे रियल-टाइम वॉइस एडवाइज़र से सीधे बात करें।
                  </p>

                  {/* Visual audio waveform preview */}
                  <div
                    aria-hidden="true"
                    className="h-16 flex items-center justify-between gap-1.5 px-4 rounded-xl bg-[#09090B] border border-zinc-800/80 mb-6"
                  >
                    {[28, 45, 72, 40, 88, 60, 95, 52, 78, 36, 68, 48, 84, 42, 64, 32].map(
                      (height, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 rounded-full bg-indigo-500/70"
                          style={{ height: `${height}%` }}
                        />
                      )
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={onOpenVoice}
                    className="w-full py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>Start Real-Time Voice Conversation</span>
                  </button>
                  <p className="text-xs text-zinc-500 text-center">
                    Instant audio response · Compare Starter, Growth & Dominance plans
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column KPI Strip below the Hero Split */}
          <div className="mt-14 pt-8 border-t border-zinc-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us — Asymmetric Editorial Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-zinc-800/80 bg-[#0D0E12]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
            <div className="lg:col-span-7">
              <div className="text-xs font-medium text-indigo-400 tracking-wide mb-2">
                Why Partner With Us
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Built for Measurable Business Growth
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-zinc-400 leading-relaxed">
                Every campaign starts with conversion tracking, competitor intelligence, and a
                dedicated team focused on qualified pipeline—not vanity impressions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {WHY_PARTNER_PILLARS.map((pillar, index) => (
              <div
                key={pillar.number}
                className={`p-7 rounded-2xl bg-[#111216] border border-zinc-800 flex flex-col justify-between ${
                  index === 0 ? "md:col-span-6" : "md:col-span-3"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 mb-5">
                    <span className="font-mono font-semibold text-amber-400">
                      {pillar.number}.
                    </span>
                    <span>{pillar.metric}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Adjacent Proof Spotlight */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-800/80">
        <div className="max-w-[1200px] mx-auto">
          <div className="rounded-2xl bg-[#111216] border border-zinc-800 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs text-zinc-400 mb-3">
                Featured Client Outcome · {featuredCase.industry} · {featuredCase.duration}
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
                {featuredCase.headline}
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                {featuredCase.summary}
              </p>
              <p className="text-xs text-zinc-300 italic">
                &ldquo;{featuredCase.quote}&rdquo; —{" "}
                <strong className="not-italic text-white">{featuredCase.author}</strong>
              </p>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-zinc-800 pt-6 lg:pt-0 lg:pl-8">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {featuredCase.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-xs text-zinc-500 mb-1">{metric.label}</div>
                    <div
                      className={`font-mono tabular-nums text-base sm:text-lg font-bold ${
                        metric.highlight ? "text-emerald-400" : "text-white"
                      }`}
                    >
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate("portfolio")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>View All 4 Case Studies</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-10">
            <div className="text-xs font-medium text-amber-400 tracking-wide mb-2">
              Common Questions
            </div>
            <h2 className="font-heading text-3xl font-bold text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-zinc-800 border-y border-zinc-800">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex justify-between items-center gap-4 font-semibold text-white text-sm sm:text-base hover:text-amber-400 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-amber-400" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-zinc-400 text-sm leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
