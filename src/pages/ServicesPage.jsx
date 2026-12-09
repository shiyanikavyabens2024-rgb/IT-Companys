import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { useGsapReveal } from "../animations/motionVariants";
import { servicesData } from "../data/servicesData";
import SectionHeader from "../components/SectionHeader";
import ServiceCard from "../components/ServiceCard";
import CTABanner from "../components/CTABanner";

export default function ServicesPage() {
  const scopeRef = useRef(null);
  const [activeService, setActiveService] = useState(null);

  useGsapReveal(scopeRef);

  return (
    <div ref={scopeRef} className="relative z-10 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our 10 Core Capabilities"
          title="Enterprise IT &"
          highlight="Digital Services"
          description="Every engagement at TechNova Solutions is architected for reliability, futuristic user experience, and measurable business ROI."
          centered
        />

        <div className="grid gap-7 md:grid-cols-2">
          {servicesData.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
              compact={false}
              onLearnMore={setActiveService}
            />
          ))}
        </div>
      </div>

      <CTABanner
        title="Need a Custom Combination of Services?"
        subtitle="Combine web, mobile, AI automation, cloud architecture, and SEO into one unified roadmap."
      />

      {activeService && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="glass-card relative w-full max-w-2xl rounded-3xl p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close service details"
              className="absolute right-5 top-5 rounded-lg border border-blue-400/25 bg-[#111A35] p-2 text-white hover:border-[#22D3EE]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#111A35] px-3 py-1 font-mono text-xs text-[#22D3EE]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{activeService.illustrationLabel}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              {activeService.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              {activeService.fullDesc}
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-400/20 bg-[#080D1C]/70 p-4">
                <div className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                  Included Features
                </div>
                <ul className="space-y-2 text-xs text-[#CBD5E1]">
                  {activeService.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-purple-400/20 bg-[#080D1C]/70 p-4">
                <div className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#8B5CF6]">
                  Key Benefits
                </div>
                <ul className="space-y-2 text-xs text-[#CBD5E1]">
                  {activeService.benefits.map((b) => (
                    <li key={b}>&bull; {b}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={`/contact?service=${encodeURIComponent(activeService.title)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] px-5 py-3 font-display text-sm font-semibold text-white"
              >
                <span>Start {activeService.title} Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="rounded-xl border border-blue-400/25 px-5 py-3 text-sm text-[#CBD5E1] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
