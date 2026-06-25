"use client";

import { motion } from "motion/react";
import { ArrowRightIcon, GithubLogoIcon, EnvelopeSimpleIcon, MapPinIcon, DownloadSimpleIcon } from "@phosphor-icons/react";

const stats = [
  { value: "99/100", label: "Capstone Score" },
  { value: "87.34", label: "GPA (out of 100)" },
  { value: "2", label: "Real Projects" },
  { value: "4+", label: "Tech Stacks" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
    >
      <div id="hero-sentinel" className="absolute top-24 left-0 h-1 w-full pointer-events-none" />

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-[20%] w-[500px] h-[500px] rounded-full bg-sky-500/[0.04] blur-[130px]" />
        <div className="absolute bottom-1/4 right-[15%] w-[400px] h-[400px] rounded-full bg-sky-400/[0.03] blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-20 items-center">

          {/* Left column */}
          <div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 mb-8 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400 font-medium select-none">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Open to Work
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[3.25rem] sm:text-6xl lg:text-7xl font-bold tracking-tighter text-zinc-50 leading-[1.04] mb-5"
            >
              Nguyen
              <br />
              <span className="text-sky-400">Khanh An</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl sm:text-2xl font-medium text-zinc-400 mb-5 tracking-tight"
            >
              Fullstack Web Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="text-base text-zinc-500 leading-relaxed mb-10 max-w-[50ch]"
            >
              Fresh graduate from VTC Academy, skilled in building full-stack web applications with Next.js, NestJS, React, and Laravel. Passionate about clean code and real user impact.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-sky-400 text-zinc-900 font-semibold text-sm hover:bg-sky-300 transition-colors duration-200 active:scale-[0.98]"
              >
                View Projects
                <span className="w-6 h-6 rounded-full bg-zinc-900/15 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowRightIcon size={12} weight="bold" />
                </span>
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nguyenkhanhan1803@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-700 text-zinc-300 font-medium text-sm hover:border-zinc-500 hover:text-zinc-50 transition-colors duration-200 active:scale-[0.98]"
              >
                <EnvelopeSimpleIcon size={16} />
                Contact Me
              </a>
              <a
                href="/CV.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-700 text-zinc-300 font-medium text-sm hover:border-sky-500/60 hover:text-sky-300 transition-colors duration-200 active:scale-[0.98]"
              >
                <DownloadSimpleIcon size={16} />
                Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-5 text-sm text-zinc-600"
            >
              <a
                href="https://github.com/NguyenKhanhAn-Sora"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-400 transition-colors"
              >
                <GithubLogoIcon size={15} />
                NguyenKhanhAn-Sora
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon size={15} />
                Ho Chi Minh City, Vietnam
              </span>
            </motion.div>
          </div>

          {/* Right column - Stats card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <div className="p-2 rounded-[2rem] bg-zinc-900/50 border border-zinc-800/80 shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
              <div className="rounded-[calc(2rem-0.5rem)] bg-zinc-900 border border-zinc-800/60 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)]">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-medium text-zinc-600 uppercase tracking-widest font-mono">Profile</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-4 rounded-xl bg-zinc-800/60 border border-zinc-700/50"
                    >
                      <div className="text-[1.6rem] font-bold text-zinc-50 tracking-tight leading-none mb-1.5">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-zinc-500 leading-tight">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="text-[11px] text-zinc-600 font-mono mb-3 uppercase tracking-wider">Core Stack</div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Next.js", "NestJS", "TypeScript", "React", "Laravel", "MongoDB"].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs rounded-lg bg-zinc-800 text-zinc-400 border border-zinc-700/50"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
