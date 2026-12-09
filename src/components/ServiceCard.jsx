import {
  Globe,
  Code2,
  Smartphone,
  Layers,
  TrendingUp,
  Search,
  BrainCircuit,
  Cloud,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const iconMap = {
  Globe,
  Code2,
  Smartphone,
  Layers,
  TrendingUp,
  Search,
  BrainCircuit,
  Cloud,
  ShieldCheck,
  ShoppingBag,
};

export default function ServiceCard({ service, index, onLearnMore, compact = false }) {
  const Icon = iconMap[service.icon] || Globe;

  return (
    <article className="glass-card glass-card-hover gsap-reveal flex flex-col justify-between rounded-2xl p-6 sm:p-7">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-gradient-to-br from-[#2563EB]/25 to-[#8B5CF6]/25 shadow-cyan">
            <Icon className="h-6 w-6 text-[#22D3EE]" />
          </div>
          <span className="font-mono text-xs text-[#CBD5E1]/60">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-white">{service.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
          {compact ? service.shortDesc : service.fullDesc}
        </p>

        {!compact && (
          <div className="mt-5 space-y-4 border-t border-blue-400/15 pt-4">
            <div>
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                Key Features
              </div>
              <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#8B5CF6]">
                Business Benefits
              </div>
              <ul className="space-y-1 text-xs text-[#CBD5E1]/90">
                {service.benefits.map((benefit) => (
                  <li key={benefit}>&bull; {benefit}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-2">
        <button
          type="button"
          onClick={() => onLearnMore?.(service)}
          className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#22D3EE] transition-all hover:gap-3 hover:text-white"
        >
          <span>Learn More</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
