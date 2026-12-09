import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export default function BlogCard({ post }) {
  return (
    <article className="glass-card glass-card-hover gsap-reveal flex flex-col justify-between overflow-hidden rounded-2xl">
      <div className={`relative h-44 border-b border-blue-400/15 bg-gradient-to-br ${post.accent} p-6 flex flex-col justify-between`}>
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-[#22D3EE]/35 bg-[#080D1C]/80 px-3 py-1 font-mono text-[11px] text-[#22D3EE]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-white/80">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#080D1C]/70 px-2 py-0.5 font-mono text-[10px] text-[#CBD5E1]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="mb-2 flex items-center gap-2 font-mono text-xs text-[#CBD5E1]/70">
            <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span>{post.publishedDate}</span>
          </div>
          <h3 className="font-display text-xl font-bold leading-snug text-white">
            {post.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">{post.excerpt}</p>
        </div>

        <Link
          to={`/blog/${post.slug}`}
          className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-[#22D3EE] transition-all hover:gap-3 hover:text-white"
        >
          <span>Read More</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
