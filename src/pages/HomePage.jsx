import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu, Shield, Sparkles, X } from "lucide-react";
import ThreeHeroScene from "../animations/ThreeHeroScene";
import { useGsapReveal, fadeInUp } from "../animations/motionVariants";
import { siteConfig } from "../data/siteConfig";
import { servicesData } from "../data/servicesData";
import { portfolioData } from "../data/portfolioData";
import { testimonialsData } from "../data/testimonialsData";
import SectionHeader from "../components/SectionHeader";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import TestimonialCard from "../components/TestimonialCard";
import CTABanner from "../components/CTABanner";

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const duration = 1100;
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          setCount(Math.round(progress * target));
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={ref} className="font-display text-3xl font-bold text-white sm:text-4xl">
      {count}
      <span className="text-[#22D3EE]">{suffix}</span>
    </span>
  );
}

export default function HomePage() {
  const scopeRef = useRef(null);
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);

  useGsapReveal(scopeRef);

  return (
    <div ref={scopeRef} className="relative z-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Hero Copy */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#22D3EE]/35 bg-[#111A35]/85 px-4 py-1.5 font-mono text-xs tracking-[0.18em] text-[#22D3EE]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#22D3EE]" />
              <span>USA &bull; UK &bull; CANADA &bull; GLOBAL IT AGENCY</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              WE BUILD THE FUTURE OF{" "}
              <span className="text-gradient-brand">DIGITAL INNOVATION</span>
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#CBD5E1] sm:text-xl">
              {siteConfig.heroSubheading} TechNova Solutions delivers custom web platforms, enterprise software, AI automation, cloud systems, and cybersecurity built for modern global growth.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] px-6 py-3.5 font-display text-sm font-bold tracking-wide text-white shadow-glow transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-400/35 bg-[#111A35]/80 px-6 py-3.5 font-display text-sm font-semibold text-white transition hover:border-[#22D3EE] hover:bg-[#111A35]"
              >
                <span>Start Your Project</span>
              </Link>
            </div>

            {/* Animated Statistics */}
            <div className="mt-12 grid grid-cols-2 gap-4 border-t border-blue-400/15 pt-8 sm:grid-cols-4">
              {siteConfig.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-blue-400/15 bg-[#111A35]/55 p-3.5">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  <p className="mt-1 text-xs text-[#CBD5E1]">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive 3D Canvas + Floating Badges */}
          <div className="relative lg:col-span-5">
            <div className="glass-card relative h-[420px] w-full overflow-hidden rounded-3xl border border-[#22D3EE]/25 sm:h-[480px]">
              <ThreeHeroScene />

              {/* Floating Interactive HUD Elements */}
              <div className="animate-float-slow pointer-events-none absolute left-4 top-4 flex items-center gap-2.5 rounded-xl border border-[#22D3EE]/35 bg-[#080D1C]/85 px-3.5 py-2 backdrop-blur-md">
                <Cpu className="h-4 w-4 text-[#22D3EE]" />
                <span className="font-mono text-[11px] text-white">Interactive 3D Core</span>
              </div>

              <div className="animate-float-slow pointer-events-none absolute bottom-4 right-4 flex items-center gap-2.5 rounded-xl border border-[#8B5CF6]/40 bg-[#080D1C]/85 px-3.5 py-2 backdrop-blur-md">
                <Shield className="h-4 w-4 text-[#8B5CF6]" />
                <span className="font-mono text-[11px] text-[#CBD5E1]">Zero-Trust Cloud Ready</span>
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-2 rounded-xl border border-blue-400/25 bg-[#080D1C]/85 px-3 py-1.5 sm:flex">
                <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
                <span className="font-mono text-[10px] text-[#CBD5E1]">Move cursor to rotate 3D mesh</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Technology Ecosystem */}
      <section className="border-y border-blue-400/15 bg-[#0B1226]/70 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.26em] text-[#CBD5E1]/75">
            Trusted Technology Stack &amp; Platform Ecosystem
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {siteConfig.partners.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center justify-center rounded-xl border border-blue-400/15 bg-[#111A35]/60 px-4 py-3 text-center transition hover:border-[#22D3EE]/40"
              >
                <span className="font-display text-sm font-bold text-white">{partner.name}</span>
                <span className="mt-0.5 font-mono text-[10px] text-[#22D3EE]">{partner.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Core Services"
              title="Comprehensive IT"
              highlight="Solutions"
              description="From custom websites and enterprise software to AI automation, cloud computing, and cybersecurity."
            />
            <Link
              to="/services"
              className="mb-12 inline-flex items-center gap-2 font-display text-sm font-semibold text-[#22D3EE] hover:text-white"
            >
              <span>View All 10 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.slice(0, 6).map((service, idx) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={idx}
                compact
                onLearnMore={() => navigate("/services")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-[#0A1023]/60 border-y border-blue-400/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Demo Portfolio Work"
              title="Featured"
              highlight="Case Concepts"
              description="Explore sample enterprise builds showcasing our engineering, UI/UX, mobile, and AI dashboard capabilities."
            />
            <Link
              to="/portfolio"
              className="mb-12 inline-flex items-center gap-2 font-display text-sm font-semibold text-[#22D3EE] hover:text-white"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portfolioData.slice(0, 3).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Why Choose TechNova"
                title="Built for"
                highlight="Global Scale"
                description="We partner with ambitious companies in the USA, UK, Canada, and worldwide to ship reliable digital products."
              />
              <div className="glass-card overflow-hidden rounded-2xl p-3">
                <img
                  src="/images/enterprise-hero-3d.jpg"
                  alt="TechNova 3D Enterprise Technology"
                  className="h-64 w-full rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {siteConfig.whyChooseUs.map((item) => (
                <div key={item.title} className="glass-card glass-card-hover gsap-reveal rounded-2xl p-6">
                  <CheckCircle2 className="mb-3 h-6 w-6 text-[#22D3EE]" />
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Preview */}
      <section className="py-20 bg-[#0A1023]/60 border-t border-blue-400/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Sample Client Reviews"
            title="Trusted by"
            highlight="Forward-Thinking Teams"
            description="Sample client testimonials illustrating how TechNova Solutions supports global digital transformation."
            centered
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonialsData.slice(0, 3).map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#22D3EE] hover:text-white"
            >
              <span>Read All Sample Testimonials</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />

      {/* Quick Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="glass-card relative w-full max-w-xl rounded-3xl p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 rounded-lg border border-blue-400/25 bg-[#111A35] p-2 text-white hover:border-[#22D3EE]"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
              {selectedProject.projectType}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {selectedProject.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              {selectedProject.summary}
            </p>
            <div className="mt-5">
              <div className="mb-2 font-mono text-xs text-[#8B5CF6]">Key Deliverables</div>
              <ul className="space-y-1.5 text-sm text-white">
                {selectedProject.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.techTags.map((tag) => (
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
                <span>Request Similar Build</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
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
