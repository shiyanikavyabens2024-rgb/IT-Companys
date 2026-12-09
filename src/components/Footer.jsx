import { Link } from "react-router-dom";
import { Globe, Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-blue-400/15 bg-[#060A16] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-gradient-to-br from-[#2563EB]/25 to-[#8B5CF6]/30">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" stroke="#22D3EE" strokeWidth="2" />
                  <circle cx="12" cy="12" r="3" fill="#8B5CF6" />
                </svg>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-white">
                  TechNova <span className="text-[#22D3EE]">Solutions</span>
                </div>
                <div className="font-mono text-[10px] tracking-widest text-[#CBD5E1]/70">
                  {siteConfig.industry}
                </div>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              {siteConfig.tagline} Engineering futuristic web, software, AI, cloud, and cybersecurity solutions for businesses across the USA, UK, Canada, and globally.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  title={social.note}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/20 bg-[#111A35]/80 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition hover:border-[#22D3EE] hover:text-white"
                >
                  <span>{social.name}</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Pages */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li><Link to="/" className="hover:text-[#22D3EE]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#22D3EE]">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#22D3EE]">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#22D3EE]">Portfolio</Link></li>
              <li><Link to="/team" className="hover:text-[#22D3EE]">Our Team</Link></li>
              <li><Link to="/testimonials" className="hover:text-[#22D3EE]">Testimonials</Link></li>
              <li><Link to="/blog" className="hover:text-[#22D3EE]">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-[#22D3EE]">Contact Us</Link></li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Core Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li><Link to="/services" className="hover:text-[#22D3EE]">Website &amp; Software Dev</Link></li>
              <li><Link to="/services" className="hover:text-[#22D3EE]">Mobile App Development</Link></li>
              <li><Link to="/services" className="hover:text-[#22D3EE]">UI/UX &amp; 3D Web Design</Link></li>
              <li><Link to="/services" className="hover:text-[#22D3EE]">Artificial Intelligence</Link></li>
              <li><Link to="/services" className="hover:text-[#22D3EE]">Cloud &amp; Cybersecurity</Link></li>
              <li><Link to="/services" className="hover:text-[#22D3EE]">E-Commerce &amp; SEO</Link></li>
            </ul>
          </div>

          {/* Configurable Contact Info */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              Global Reach
            </h3>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span>Serving USA, UK, Canada &amp; International Clients</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span>{siteConfig.contactPlaceholders.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <span>{siteConfig.contactPlaceholders.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <span>{siteConfig.contactPlaceholders.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-blue-400/10 pt-8 text-xs text-[#CBD5E1]/70 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} TechNova Solutions. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind CSS, Three.js, GSAP, Framer Motion, Express &amp; MySQL.</p>
        </div>
      </div>
    </footer>
  );
}
