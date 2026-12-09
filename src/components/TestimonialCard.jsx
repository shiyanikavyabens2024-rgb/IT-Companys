import { Star, Quote } from "lucide-react";

export default function TestimonialCard({ item }) {
  return (
    <article className="glass-card glass-card-hover gsap-reveal flex flex-col justify-between rounded-2xl p-6 sm:p-7">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {Array.from({ length: item.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="h-4 w-4 fill-[#22D3EE] text-[#22D3EE]"
              />
            ))}
          </div>
          <Quote className="h-5 w-5 text-[#8B5CF6]/70" />
        </div>

        <p className="text-sm leading-relaxed text-[#CBD5E1]">
          &ldquo;{item.feedback}&rdquo;
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3.5 border-t border-blue-400/15 pt-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] font-display text-sm font-bold text-white">
          {item.initials}
        </div>
        <div>
          <div className="font-display text-sm font-bold text-white">
            {item.clientName}
          </div>
          <div className="text-xs text-[#22D3EE]">{item.role}</div>
          <div className="text-[11px] text-[#CBD5E1]/75">{item.companyName}</div>
        </div>
      </div>
    </article>
  );
}
