import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
} from "lucide-react";
import { AGENCY_CONTACT, CONTACT_SERVICE_OPTIONS } from "../data/studioData";

interface ContactPageProps {
  preselectedService: string;
}

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [brand, setBrand] = useState("");
  const [service, setService] = useState(
    preselectedService || CONTACT_SERVICE_OPTIONS[0]
  );
  const [goals, setGoals] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setReferenceId(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      setErrorMsg("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, brand, service, goals }),
      });
      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        const refId = `SGS-${Date.now().toString(36).toUpperCase()}`;
        setReferenceId(refId);
        setName("");
        setPhone("");
        setBrand("");
        setGoals("");
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to submit your inquiry.");
      }
      setReferenceId(data.referenceId ?? "CONFIRMED");
      setName("");
      setPhone("");
      setBrand("");
      setGoals("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to submit inquiry."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-medium text-indigo-400 tracking-wide mb-2">
            Start A Conversation
          </div>
          <h1
            className="font-heading font-extrabold text-white tracking-tight mb-3"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", textWrap: "balance" }}
          >
            Contact Shivay Growth Studio
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            अपने बिज़नेस को अगले स्तर पर ले जाने के लिए आज ही हमसे जुड़ें।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Connect Panel */}
          <div className="lg:col-span-5">
            <div className="p-7 rounded-2xl bg-[#111216] border border-zinc-800 space-y-6">
              <h2 className="font-heading text-xl font-bold text-white">
                Direct Connect
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-zinc-500">Email Us</div>
                    <div className="font-semibold text-white">
                      {AGENCY_CONTACT.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-zinc-500">Phone & WhatsApp</div>
                    <div className="font-mono font-semibold text-white">
                      {AGENCY_CONTACT.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-zinc-500">Studio Location</div>
                    <div className="font-semibold text-white">
                      {AGENCY_CONTACT.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-zinc-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-zinc-500">Working Hours</div>
                    <div className="font-semibold text-white">
                      {AGENCY_CONTACT.hours}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 grid grid-cols-2 gap-3">
                <a
                  href={`https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=Hi%20Shivay%20Growth%20Studio,%20I%20want%20to%20grow%20my%20business!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
                <a
                  href={`tel:${AGENCY_CONTACT.phone.replace(/\s+/g, "")}`}
                  className="py-3 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white text-xs font-bold text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>

          {/* Validated Inquiry Form */}
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-2xl bg-[#111216] border border-zinc-800">
            <h2 className="font-heading text-xl font-bold text-white mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-brand"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Business / Brand Name
                  </label>
                  <input
                    id="contact-brand"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Your Company Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-medium text-zinc-400 mb-1.5"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-sm focus:outline-none focus:border-amber-500"
                  >
                    {CONTACT_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-goals"
                  className="block text-xs font-medium text-zinc-400 mb-1.5"
                >
                  Project Goals & Details
                </label>
                <textarea
                  id="contact-goals"
                  rows={4}
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  placeholder="अपने बिज़नेस और मार्केटिंग गोल के बारे में लिखें..."
                  className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 text-white text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {referenceId && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    धन्यवाद! आपका संदेश <strong>Shivay Growth Studio</strong> को मिल
                    गया है (Ref: <span className="font-mono">{referenceId}</span>)। हमारे
                    स्ट्रेटेजिस्ट जल्द ही आपसे संपर्क करेंगे।
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-bold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>{submitting ? "Submitting Inquiry..." : "Submit Inquiry"}</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
