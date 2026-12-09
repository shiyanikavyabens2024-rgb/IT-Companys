import { ArrowUpRight, Layers, Shield, Cpu, Smartphone, ShoppingCart, Activity } from "lucide-react";

const previewIconMap = {
  ecommerce: ShoppingCart,
  hospital: Activity,
  banking: Shield,
  business: Layers,
  mobile: Smartphone,
  ai: Cpu,
};

export default function ProjectCard({ project, onSelect }) {
  const PreviewIcon = previewIconMap[project.previewType] || Layers;

  return (
    <article className="glass-card glass-card-hover gsap-reveal group flex flex-col justify-between overflow-hidden rounded-2xl">
      {/* Interactive Visual Mockup Preview */}
      <div className={`relative h-56 overflow-hidden border-b border-blue-400/15 bg-gradient-to-br ${project.gradient} p-5`}>
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-[#080D1C]/75 px-3 py-1 font-mono text-[11px] text-[#22D3EE]">
            {project.category}
          </span>
          <span className="rounded-full border border-purple-400/30 bg-[#080D1C]/75 px-2.5 py-0.5 font-mono text-[10px] text-[#CBD5E1]">
            DEMO WORK
          </span>
        </div>

        {/* Stylized Mockup Window */}
        <div className="mt-4 rounded-xl border border-white/15 bg-[#080D1C]/85 p-3.5 shadow-2xl transition-transform duration-300 group-hover:scale-[1.03]">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <PreviewIcon className="h-4 w-4 text-[#22D3EE]" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 space-y-1.5">
              <div className="h-2.5 w-3/4 rounded bg-gradient-to-r from-[#2563EB] to-[#22D3EE]/70" />
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="h-2 w-5/6 rounded bg-white/10" />
            </div>
            <div className="flex items-center justify-center rounded-lg border border-blue-400/20 bg-[#111A35] p-2">
              <PreviewIcon className="h-6 w-6 text-[#8B5CF6]" />
            </div>
          </div>
          <div className="mt-3 flex gap-1.5">
            <div className="h-1.5 flex-1 rounded bg-[#2563EB]/60" />
            <div className="h-1.5 flex-1 rounded bg-[#8B5CF6]/60" />
            <div className="h-1.5 flex-1 rounded bg-[#22D3EE]/60" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
            {project.projectType}
          </div>
          <h3 className="mt-1.5 font-display text-xl font-bold text-white">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-blue-400/20 bg-[#111A35]/90 px-2.5 py-0.5 font-mono text-[11px] text-[#CBD5E1]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect?.(project)}
          className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-[#22D3EE] transition-colors hover:text-white"
        >
          <span>View Project</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}
