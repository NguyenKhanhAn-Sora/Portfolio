"use client";

import { motion } from "motion/react";
import { GraduationCap, Trophy, Star } from "@phosphor-icons/react";

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32 border-t border-zinc-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-50 mb-3">
            Education
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="p-1.5 rounded-[1.75rem] bg-zinc-900/40 border border-zinc-800/70 max-w-3xl"
        >
          <div className="rounded-[calc(1.75rem-0.375rem)] bg-zinc-900 border border-zinc-800/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] p-8 md:p-10">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center shrink-0">
                <GraduationCap size={28} className="text-sky-400" />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-50 tracking-tight mb-1">
                      Fullstack Web Development
                    </h3>
                    <p className="text-sky-400 font-medium text-sm">VTC Academy</p>
                  </div>
                  <span className="text-xs font-mono text-zinc-600 mt-0.5">2024 - 2026</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-zinc-800/50 border border-zinc-700/40">
                    <Star size={18} className="text-sky-400 shrink-0" />
                    <div>
                      <div className="text-lg font-bold text-zinc-50 leading-none mb-1">87.34</div>
                      <div className="text-xs text-zinc-500">GPA out of 100</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-zinc-800/50 border border-zinc-700/40">
                    <Trophy size={18} className="text-sky-400 shrink-0" />
                    <div>
                      <div className="text-lg font-bold text-zinc-50 leading-none mb-1">Very Good</div>
                      <div className="text-xs text-zinc-500">Graduation Rank</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-sky-400/10 border border-sky-400/20">
                    <span className="text-2xl font-bold text-sky-400 leading-none">99</span>
                    <div>
                      <div className="text-sm font-semibold text-zinc-200 leading-none mb-1">/100</div>
                      <div className="text-xs text-zinc-500">Capstone Score</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
