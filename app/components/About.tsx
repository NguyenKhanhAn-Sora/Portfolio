"use client";

import { motion } from "motion/react";

const highlights = [
  { value: "2", unit: " Years", desc: "of intensive fullstack web development training" },
  { value: "99", unit: "/100", desc: "Capstone project score at VTC Academy" },
  { value: "87.34", unit: " GPA", desc: "out of 100, graduation rank: Very Good" },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-t border-zinc-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-50 mb-6 leading-[1.1]">
              Turning ideas into
              <br />
              <span className="text-sky-400">production-ready</span> apps.
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-5 max-w-[58ch]">
              I am a fresh graduate from VTC Academy with a Very Good classification, specializing
              in fullstack web development. During 2 years of training, I built two complete
              real-world platforms from scratch, taking ownership of frontend, backend, database
              design, and cloud integrations.
            </p>
            <p className="text-zinc-500 leading-relaxed max-w-[58ch]">
              I am eager to join a professional team as a Fullstack, Frontend, or Backend Developer
              and continue growing in a real engineering environment.
            </p>
          </motion.div>

          <div className="flex flex-col gap-3">
            {highlights.map((h, i) => (
              <motion.div
                key={h.desc}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-center gap-5 p-5 rounded-2xl bg-zinc-900 border border-zinc-800/80"
              >
                <div className="shrink-0 min-w-[5.5rem]">
                  <span className="text-3xl font-bold text-sky-400 tracking-tight leading-none">
                    {h.value}
                  </span>
                  <span className="text-base font-semibold text-zinc-400">{h.unit}</span>
                </div>
                <div className="w-px h-8 bg-zinc-800 shrink-0" />
                <p className="text-zinc-500 text-sm leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
