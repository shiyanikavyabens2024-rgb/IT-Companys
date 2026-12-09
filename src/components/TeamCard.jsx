import { Linkedin, Github, Twitter } from "lucide-react";

export default function TeamCard({ member }) {
  return (
    <article className="glass-card glass-card-hover gsap-reveal flex flex-col justify-between rounded-2xl p-6 text-center">
      <div>
        <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-400/30 bg-gradient-to-br p-1 shadow-glow">
          <div
            className={`flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br ${member.gradient} font-display text-2xl font-bold text-white`}
          >
            {member.initials}
          </div>
        </div>

        <span className="inline-block rounded-full border border-[#22D3EE]/30 bg-[#111A35] px-3 py-1 font-mono text-[11px] text-[#22D3EE]">
          {member.specialty}
        </span>

        <h3 className="mt-3 font-display text-xl font-bold text-white">{member.name}</h3>
        <p className="mt-1 text-xs font-medium text-[#8B5CF6]">{member.designation}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">{member.intro}</p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3 border-t border-blue-400/15 pt-4">
        <a
          href={member.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={`${member.name} LinkedIn`}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/20 bg-[#111A35] text-[#CBD5E1] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href={member.socials.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${member.name} GitHub`}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/20 bg-[#111A35] text-[#CBD5E1] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={member.socials.twitter}
          target="_blank"
          rel="noreferrer"
          aria-label={`${member.name} X`}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/20 bg-[#111A35] text-[#CBD5E1] transition hover:border-[#8B5CF6] hover:text-[#8B5CF6]"
        >
          <Twitter className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
