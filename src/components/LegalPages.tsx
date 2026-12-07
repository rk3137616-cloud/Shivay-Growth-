import { Shield, AlertTriangle, RotateCcw, Scale } from "lucide-react";

export function TermsPage() {
  const clauses = [
    {
      title: "1. Scope of Digital Marketing Services",
      body: "Shivay Growth Studio agrees to provide digital marketing, advertising management, SEO, social media, and web development services as outlined in the mutually agreed proposal or selected monthly package. Any additional deliverables outside the agreed scope will be billed separately.",
    },
    {
      title: "2. Ad Spend & Third-Party Platform Billing",
      body: "Agency management fees do not include actual advertising budgets paid to third-party platforms such as Meta (Facebook/Instagram), Google Ads, LinkedIn, or YouTube. All ad spend is paid directly by the client via their connected billing method on those platforms.",
    },
    {
      title: "3. Payment Terms & Billing Cycle",
      body: "Monthly retainer packages are billed 100% in advance prior to the commencement of work each month. For website development projects, 50% advance is required to initiate design and 50% upon final staging approval before live deployment.",
    },
    {
      title: "4. Client Responsibilities & Approvals",
      body: "Timely delivery of campaigns depends on prompt provision of brand assets, product details, ad account access, and content approvals by the client. Delays in client feedback may shift campaign launch timelines accordingly.",
    },
    {
      title: "5. Intellectual Property Rights",
      body: "Upon receipt of full payment, all custom creatives, ad copies, landing pages, and source code created specifically for the client become the intellectual property of the client. Shivay Growth Studio retains the right to showcase non-confidential campaign metrics in its portfolio.",
    },
    {
      title: "6. Cancellation & Notice Period",
      body: "Either party may terminate a monthly retainer agreement by providing a written notice at least 15 days prior to the next billing cycle.",
    },
  ];

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto p-7 sm:p-10 rounded-2xl bg-[#111216] border border-zinc-800">
        <div className="text-xs font-medium text-indigo-400 tracking-wide mb-2">
          Service Agreement
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Terms & Conditions
        </h1>
        <p className="text-xs text-zinc-400 mb-8 pb-6 border-b border-zinc-800">
          Last Updated: December 2026 · Shivay Growth Studio (India)
        </p>

        <div className="space-y-6 text-zinc-300 text-sm leading-relaxed">
          {clauses.map((clause) => (
            <div key={clause.title}>
              <h2 className="font-heading text-base sm:text-lg font-bold text-white mb-1.5">
                {clause.title}
              </h2>
              <p className="text-zinc-400">{clause.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LegalPage() {
  const policies = [
    {
      icon: Shield,
      color: "text-indigo-400",
      title: "1. Privacy Policy (Data Protection)",
      body: "Shivay Growth Studio respects your privacy. Information collected through our Free Audit tool or Contact forms (Name, Phone Number, Email, Website URL) is strictly used to prepare your marketing audit and communicate regarding our services. We never sell, rent, or trade your personal or business data to third parties.",
    },
    {
      icon: AlertTriangle,
      color: "text-amber-400",
      title: "2. Marketing & Ad Results Disclaimer",
      body: "While Shivay Growth Studio uses proven data-driven strategies to maximize your Return on Ad Spend (ROAS) and organic rankings, digital marketing outcomes depend on multiple external factors including market demand, product pricing, sales team follow-up, and platform algorithm updates (Google/Meta). Past case study results do not guarantee identical future numbers for every business.",
    },
    {
      icon: RotateCcw,
      color: "text-emerald-400",
      title: "3. Refund & Revision Policy",
      body: "Because digital marketing involves dedicated human expertise, creative production, and strategic hours, fees paid for services already rendered or active monthly retainers are non-refundable. However, we offer unlimited creative revisions during the approval phase to ensure 100% satisfaction with your campaigns.",
    },
    {
      icon: Scale,
      color: "text-zinc-300",
      title: "4. Governing Law & Jurisdiction",
      body: "All agreements, policies, and disputes arising out of the use of Shivay Growth Studio's website or services shall be governed by and construed in accordance with the laws of India.",
    },
  ];

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto p-7 sm:p-10 rounded-2xl bg-[#111216] border border-zinc-800">
        <div className="text-xs font-medium text-amber-400 tracking-wide mb-2">
          Compliance & Transparency
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Legal Policies & Disclaimers
        </h1>
        <p className="text-xs text-zinc-400 mb-8 pb-6 border-b border-zinc-800">
          Privacy Policy · Refund Policy · Earnings & Ad Results Disclaimer
        </p>

        <div className="divide-y divide-zinc-800/80">
          {policies.map((policy) => {
            const Icon = policy.icon;
            return (
              <div key={policy.title} className="py-6 first:pt-0 last:pb-0">
                <h2 className="font-heading text-base sm:text-lg font-bold text-white mb-2 flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${policy.color}`} aria-hidden="true" />
                  <span>{policy.title}</span>
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {policy.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
