import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { useGsapReveal } from "../animations/motionVariants";
import { portfolioData, portfolioCategories } from "../data/portfolioData";
import SectionHeader from "../components/SectionHeader";
import ProjectCard from "../components/ProjectCard";
import CTABanner from "../components/CTABanner";

export default function PortfolioPage() {
  const scopeRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  useGsapReveal(scopeRef);

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === selectedCategory);

  return (
    <div ref={scopeRef} className="relative z-10 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Demo Portfolio Showcase"
          title="Featured Digital"
          highlight="Case Concepts"
          description="All projects displayed below are clearly labeled demo portfolio work demonstrating TechNova Solutions' engineering, UI/UX, mobile, and AI capabilities."
          centered
        />

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2 font-display text-xs font-semibold tracking-wider transition sm:text-sm ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] text-white shadow-glow"
                  : "border border-blue-400/20 bg-[#111A35]/75 text-[#CBD5E1] hover:border-[#22D3EE] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      <CTABanner
        title="Want to See a Tailored Prototype for Your Industry?"
        subtitle="Share your domain requirements and we will design a custom roadmap and architecture proposal."
      />

      {activeProject && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="glass-card relative w-full max-w-xl rounded-3xl p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project preview"
              className="absolute right-5 top-5 rounded-lg border border-blue-400/25 bg-[#111A35] p-2 text-white hover:border-[#22D3EE]"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
              {activeProject.projectType}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {activeProject.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              {activeProject.summary}
            </p>
            <div className="mt-5">
              <div className="mb-2 font-mono text-xs text-[#8B5CF6]">Demo Scope Highlights</div>
              <ul className="space-y-1.5 text-sm text-white">
                {activeProject.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {activeProject.techTags.map((tag) => (
                <span key={tag} className="rounded-full border border-blue-400/25 bg-[#111A35] px-3 py-1 font-mono text-xs text-[#CBD5E1]">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-7 flex gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] px-5 py-2.5 font-display text-sm font-semibold text-white"
              >
                <span>Build Something Similar</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-xl border border-blue-400/25 px-5 py-2.5 text-sm text-[#CBD5E1] hover:text-white"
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
