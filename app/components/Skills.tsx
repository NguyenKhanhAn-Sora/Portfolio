"use client";

import { motion } from "motion/react";

const skillCategories = [
  {
    tag: "<>",
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "PHP", "Golang"],
  },
  {
    tag: "</>",
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Sass", "Bootstrap"],
  },
  {
    tag: "fn()",
    title: "Backend",
    skills: ["Node.js", "Express.js", "NestJS", "Laravel"],
  },
  {
    tag: "[ ]",
    title: "Mobile",
    skills: ["Flutter", "React Native"],
  },
  {
    tag: "DB",
    title: "Database",
    skills: ["MongoDB", "MySQL"],
  },
  {
    tag: "$/",
    title: "DevOps & Tools",
    skills: ["Git", "GitHub", "Docker", "Postman", "Figma", "Nginx", "VPS"],
  },
  {
    tag: "~>",
    title: "Cloud & Services",
    skills: [
      "Cloudinary",
      "Amazon S3",
      "Amazon Rekognition",
      "Firebase FCM",
      "Stripe",
      "PayPal",
    ],
  },
  {
    tag: "::",
    title: "Architecture & Concepts",
    skills: [
      "RESTful APIs",
      "Socket.IO",
      "LiveKit",
      "MVC",
      "Responsive Design",
      "Authentication",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 border-t border-zinc-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-50 mb-3">
            Technical Skills
          </h2>
          <p className="text-zinc-500 max-w-[55ch]">
            A broad fullstack skill set built through 2 years of hands-on project development
            across multiple tech stacks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.55,
                delay: i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group p-5 rounded-2xl bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700/60 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="font-mono text-sky-400/60 text-xs select-none">{cat.tag}</span>
                <h3 className="font-semibold text-zinc-200 text-sm">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-xs rounded-lg bg-zinc-800 text-zinc-400 border border-zinc-700/40 group-hover:border-zinc-600/40 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
