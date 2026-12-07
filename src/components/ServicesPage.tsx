import { Check, ArrowRight } from "lucide-react";
import { PRICING_TIERS, SERVICES_LIST } from "../data/studioData";

interface ServicesPageProps {
  onBookService: (serviceName: string) => void;
}

export function ServicesPage({ onBookService }: ServicesPageProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-medium text-indigo-400 tracking-wide mb-2">
            360° Digital Solutions
          </div>
          <h1
            className="font-heading font-extrabold text-white tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", textWrap: "balance" }}
          >
            Our Digital Marketing Services
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            आपके बिज़नेस को लोकल से नेशनल ब्रांड बनाने के लिए हमारी संपूर्ण डिजिटल मार्केटिंग
            सेवाएँ।
          </p>
        </div>

        {/* 6 Core Digital Marketing Services — Numbered Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="p-6 sm:p-7 rounded-2xl bg-[#111216] border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`font-mono text-sm font-bold ${service.accentColor}`}>
                    {service.number}.
                  </span>
                  <span className="text-xs text-zinc-500">Managed Execution</span>
                </div>
                <h2 className="font-heading text-xl font-bold text-white mb-2.5">
                  {service.title}
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2 text-xs text-zinc-300 pt-4 border-t border-zinc-800/80 mb-6">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onBookService(service.id)}
                className="w-full py-2.5 px-4 rounded-lg bg-zinc-900 hover:bg-amber-500 hover:text-zinc-950 border border-zinc-700 hover:border-amber-500 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Book This Service</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Transparent Pricing Packages */}
        <div className="pt-14 border-t border-zinc-800/80">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-medium text-amber-400 tracking-wide mb-2">
              Flexible Packages
            </div>
            <h2 className="font-heading text-3xl font-bold text-white">
              Growth Plans Tailored to Your Stage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`p-7 rounded-2xl flex flex-col justify-between ${
                  tier.popular
                    ? "bg-[#151722] border border-amber-500/60"
                    : "bg-[#111216] border border-zinc-800"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-semibold text-zinc-300">
                      {tier.name}
                    </span>
                    {tier.popular && (
                      <span className="text-xs font-bold text-amber-400">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="font-mono tabular-nums text-3xl font-extrabold text-white">
                      {tier.price}
                    </span>
                    <span className="text-xs text-zinc-400">{tier.period}</span>
                  </div>

                  <p className="text-xs text-zinc-400 mb-6 pb-5 border-b border-zinc-800/80">
                    {tier.tagline}
                  </p>

                  <ul className="space-y-3 text-sm text-zinc-300 mb-8">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.popular ? "text-amber-400" : "text-indigo-400"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onBookService(tier.selectValue)}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-colors ${
                    tier.popular
                      ? "bg-amber-500 hover:bg-amber-400 text-zinc-950"
                      : "bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white"
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
