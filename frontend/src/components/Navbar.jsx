import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { num: "01", label: "Home", subtitle: "Index & Thesis", to: "/" },
  { num: "02", label: "Gallery", subtitle: "Selected Works", to: "/gallery" },
  { num: "03", label: "About", subtitle: "Darkroom & Practice", to: "/about" },
  { num: "04", label: "Contact", subtitle: "Commissions", to: "/contact" },
];

export default function Navbar({ mode = "noir", onToggleMode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleToggleMode = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleMode?.();
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-canvas/85 backdrop-blur-xl border-b border-gold/25 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 font-display italic text-xl md:text-2xl text-ink"
          >
            <span className="w-1.5 h-1.5 rotate-45 bg-[#d6a85b]" />
            Graphit Noir
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-[11px] uppercase tracking-[0.26em] transition-colors ${
                    active ? "text-[#d6a85b]" : "text-ink/75 hover:text-[#d6a85b]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#d6a85b]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleMode}
              className="touch-manipulation relative z-10 px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.24em] text-[#d6a85b] border border-[#d6a85b]/45 hover:bg-[#d6a85b]/10 active:scale-95 transition-all"
            >
              {mode === "paper" ? "Noir" : "Paper"}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Toggle navigation"
              className="touch-manipulation md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 border border-[#d6a85b]/45 bg-elevated/60"
            >
              <span
                className={`w-5 h-px bg-[#d6a85b] transition-transform duration-300 ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`w-5 h-px bg-[#d6a85b] transition-transform duration-300 ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-0 z-40 bg-canvas/98 backdrop-blur-2xl pt-24 pb-8 px-6 flex flex-col justify-between"
          >
            <div className="w-full max-w-md mx-auto divide-y divide-[#d6a85b]/20 border-y border-[#d6a85b]/20">
              {NAV_LINKS.map((item, idx) => {
                const active = pathname === item.to;
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="group py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="text-[10px] tracking-[0.22em] text-[#d6a85b]/75">
                          {item.num}
                        </span>
                        <span
                          className={`font-display text-2xl sm:text-3xl leading-none transition-all ${
                            active
                              ? "italic text-[#d6a85b]"
                              : "text-ink group-hover:italic group-hover:text-[#d6a85b]"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <span className="text-[9px] uppercase tracking-[0.2em] text-muted shrink-0">
                        {item.subtitle}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="w-full max-w-md mx-auto flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-muted pt-5">
              <span>Graphit Noir Archive</span>
              <button
                type="button"
                onClick={handleToggleMode}
                className="touch-manipulation text-[#d6a85b] underline underline-offset-4"
              >
                {mode === "paper" ? "Switch to Noir" : "Switch to Paper"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}