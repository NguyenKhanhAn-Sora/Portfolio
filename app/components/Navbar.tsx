"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ListIcon, XIcon, DownloadSimpleIcon } from "@phosphor-icons/react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("hero-sentinel");
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50"
      >
        <div
          className={`flex items-center gap-1 px-3 py-2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            scrolled
              ? "bg-zinc-900/95 border border-zinc-800/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              : "bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-md"
          }`}
        >
          <button
            onClick={() => scrollTo("#hero")}
            className="font-bold text-sm text-zinc-50 px-3 py-1.5 rounded-full hover:bg-zinc-800/60 transition-colors cursor-pointer"
          >
            KA
          </button>

          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-50 rounded-full transition-colors duration-200 hover:bg-zinc-800/60 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <a
              href="/CV.pdf"
              download
              className="inline-flex items-center gap-1.5 ml-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-sky-400 border border-sky-400/30 hover:bg-sky-400/10 transition-colors duration-200"
            >
              <DownloadSimpleIcon size={13} />
              CV
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex items-center justify-center w-9 h-9 text-zinc-400 hover:text-zinc-50 rounded-full hover:bg-zinc-800/60 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? <XIcon size={18} /> : <ListIcon size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-zinc-950/97 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => scrollTo(link.href)}
                  className="text-2xl font-semibold text-zinc-300 hover:text-zinc-50 transition-colors py-3 cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: NAV_LINKS.length * 0.06, ease: [0.16, 1, 0.3, 1] }}
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nguyenkhanhan1803@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 px-8 py-3.5 text-base font-semibold text-zinc-900 bg-sky-400 rounded-full"
              >
                Hire Me
              </motion.a>
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: (NAV_LINKS.length + 1) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                href="/CV.pdf"
                download
                className="mt-2 inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-zinc-300 border border-zinc-700 rounded-full hover:border-sky-400/50 hover:text-sky-300 transition-colors"
              >
                <DownloadSimpleIcon size={18} />
                Download CV
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
