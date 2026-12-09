export default function SectionHeader({ eyebrow, title, highlight, description, centered = false }) {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="h-0.5 w-6 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6]" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[42px]">
        {title}{" "}
        {highlight && <span className="text-gradient-brand">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
