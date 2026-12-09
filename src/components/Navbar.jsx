import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Our Team", path: "/team" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-blue-400/15 bg-[#080D1C]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-gradient-to-br from-[#2563EB]/25 to-[#8B5CF6]/30 shadow-cyan transition-transform duration-300 group-hover:scale-105">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" stroke="#22D3EE" strokeWidth="2" />
              <circle cx="12" cy="12" r="3.2" fill="#8B5CF6" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-wider text-white sm:text-lg">
              TECHNOVA <span className="text-[#22D3EE]">SOLUTIONS</span>
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.18em] text-[#CBD5E1]/75 sm:block">
              INNOVATING TODAY, TRANSFORMING TOMORROW.
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#22D3EE]"
                    : "text-[#CBD5E1] hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] px-5 py-2.5 font-display text-sm font-semibold tracking-wide text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
          >
            <span>Start Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-[#111A35] text-white xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-blue-400/15 bg-[#080D1C]/98 xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#111A35] text-[#22D3EE]"
                        : "text-[#CBD5E1] hover:bg-[#111A35]/60 hover:text-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] px-5 py-3 font-display text-sm font-semibold text-white"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
