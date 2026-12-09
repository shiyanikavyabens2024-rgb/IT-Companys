import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTABanner({
  title = "Ready to Build Your Next Digital Breakthrough?",
  subtitle = "Partner with TechNova Solutions for scalable engineering, futuristic 3D web experiences, AI automation, and cloud security.",
}) {
  return (
    <section className="relative z-10 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-blue-400/30 bg-gradient-to-r from-[#111A35] via-[#1B2452] to-[#281A4E] p-8 shadow-glow sm:p-12 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#8B5CF6]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#22D3EE]/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#080D1C]/60 px-3.5 py-1 font-mono text-xs tracking-widest text-[#22D3EE]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>INNOVATING TODAY, TRANSFORMING TOMORROW</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-3 text-base text-[#CBD5E1]">{subtitle}</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] px-6 py-3.5 font-display text-sm font-bold tracking-wide text-white shadow-glow transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-300/30 bg-[#080D1C]/65 px-6 py-3.5 font-display text-sm font-semibold text-white transition hover:border-[#22D3EE]"
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
