import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Eye, HeartHandshake, Rocket, ShieldCheck, Cpu } from "lucide-react";
import { useGsapReveal } from "../animations/motionVariants";
import { siteConfig } from "../data/siteConfig";
import { teamData } from "../data/teamData";
import SectionHeader from "../components/SectionHeader";
import TeamCard from "../components/TeamCard";
import CTABanner from "../components/CTABanner";

const coreValues = [
  {
    icon: Rocket,
    title: "Engineering Excellence",
    desc: "Clean, modular architecture built for maintainability, speed, and zero-downtime releases.",
  },
  {
    icon: ShieldCheck,
    title: "Security by Design",
    desc: "Proactive threat protection, validation, and data privacy embedded into every layer.",
  },
  {
    icon: HeartHandshake,
    title: "Client Partnership",
    desc: "Transparent communication and collaborative sprint delivery across global time zones.",
  },
  {
    icon: Cpu,
    title: "Continuous Innovation",
    desc: "Practical adoption of AI automation, 3D web experiences, and resilient cloud tooling.",
  },
];

const techExpertise = [
  "React.js & Vite",
  "Tailwind CSS",
  "Three.js & GSAP",
  "Framer Motion",
  "Node.js & Express",
  "MySQL Databases",
  "React Native & Flutter",
  "AWS / Azure / GCP",
  "AI Agents & RAG",
  "Zero-Trust Security",
  "Technical SEO",
  "Headless E-Commerce",
];

export default function AboutPage() {
  const scopeRef = useRef(null);
  useGsapReveal(scopeRef);

  return (
    <div ref={scopeRef} className="relative z-10 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="About TechNova Solutions"
              title="Innovating Today,"
              highlight="Transforming Tomorrow."
              description="TechNova Solutions is a modern software development and IT solutions agency dedicated to helping businesses across the USA, UK, Canada, and global markets turn ambitious ideas into scalable digital products."
            />
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-white">Our Story</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                Founded around the conviction that enterprise software should feel both rock-solid under the hood and effortless on screen, TechNova Solutions unites full-stack engineers, AI specialists, cloud architects, and 3D UI/UX designers in integrated delivery squads.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                Whether launching a greenfield SaaS platform, modernizing legacy operations, or scaling digital acquisition, we engineer measurable outcomes rather than one-off templates.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-card overflow-hidden rounded-3xl p-3">
              <img
                src="/images/3d-tech-hero.jpg"
                alt="TechNova Technology Ecosystem"
                className="h-[380px] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission, Vision, Goals */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="glass-card gsap-reveal rounded-2xl p-7">
            <Compass className="mb-4 h-7 w-7 text-[#22D3EE]" />
            <h3 className="font-display text-xl font-bold text-white">Our Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              To empower global businesses with secure, high-performing software, intelligent automation, and modern digital experiences that accelerate growth.
            </p>
          </div>
          <div className="glass-card gsap-reveal rounded-2xl p-7">
            <Eye className="mb-4 h-7 w-7 text-[#8B5CF6]" />
            <h3 className="font-display text-xl font-bold text-white">Our Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              To stand among the most trusted international IT engineering partners recognized for futuristic design craft, cloud reliability, and practical AI innovation.
            </p>
          </div>
          <div className="glass-card gsap-reveal rounded-2xl p-7">
            <Rocket className="mb-4 h-7 w-7 text-[#2563EB]" />
            <h3 className="font-display text-xl font-bold text-white">Company Goals</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              Deliver transparent agile execution, champion zero-trust cybersecurity practices, and create long-term technical value for every client organization.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-20">
          <SectionHeader
            eyebrow="Core Values"
            title="Principles That"
            highlight="Guide Every Build"
            centered
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="glass-card glass-card-hover gsap-reveal rounded-2xl p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#111A35]">
                    <Icon className="h-5 w-5 text-[#22D3EE]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{val.title}</h3>
                  <p className="mt-2 text-sm text-[#CBD5E1]">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Working Process */}
        <div className="mt-20">
          <SectionHeader
            eyebrow="Our Working Process"
            title="From Concept to"
            highlight="Global Launch"
            centered
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.workingProcess.map((proc) => (
              <div key={proc.step} className="glass-card gsap-reveal rounded-2xl p-6">
                <span className="inline-block rounded-lg border border-[#22D3EE]/30 bg-[#111A35] px-3 py-1 font-mono text-xs text-[#22D3EE]">
                  STEP {proc.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{proc.title}</h3>
                <p className="mt-2 text-sm text-[#CBD5E1]">{proc.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Expertise */}
        <div className="mt-20 glass-card rounded-3xl p-8 sm:p-10">
          <SectionHeader
            eyebrow="Technology Expertise"
            title="Modern Stack"
            highlight="Mastery"
            description="Our multidisciplinary squads build across modern frontend, backend, database, cloud, AI, and security technologies."
          />
          <div className="flex flex-wrap gap-3">
            {techExpertise.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-blue-400/25 bg-[#080D1C]/80 px-4 py-2 font-mono text-xs text-[#CBD5E1] transition hover:border-[#22D3EE] hover:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Team Introduction */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Leadership & Specialists"
              title="Meet Our"
              highlight="Core Team"
              description="Sample team leadership profiles illustrating our multidisciplinary engineering structure."
            />
            <Link
              to="/team"
              className="mb-12 inline-flex items-center gap-2 font-display text-sm font-semibold text-[#22D3EE] hover:text-white"
            >
              <span>View Full Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {teamData.slice(0, 3).map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>

      <CTABanner />
    </div>
  );
}
