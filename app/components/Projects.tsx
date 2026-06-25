"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRightIcon,
  GithubLogoIcon,
  PlayIcon,
  ImagesIcon,
  CaretLeftIcon,
  CaretRightIcon,
  XIcon,
} from "@phosphor-icons/react";

interface VideoItem {
  title: string;
  id: string;
}

interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  year: string;
  score: string;
  isBlue: boolean;
  description: string;
  highlights: string[];
  stack: string[];
  link: string | null;
  screenshots: string[];
  videos: VideoItem[];
}

const PROJECTS: ProjectData[] = [
  {
    id: "cordigram",
    title: "Cordigram",
    subtitle: "Social Media Platform",
    type: "Capstone Project",
    year: "2026",
    score: "99/100",
    isBlue: true,
    description:
      "A full-featured social media platform built in a 2-member team, with over 30 active users. Led the entire Social Network module end-to-end: frontend, backend APIs, database design, and documentation. Includes livestreaming, real-time notifications, AI content moderation, and payment processing.",
    highlights: [
      "Real-time chat and notifications via Socket.IO",
      "Livestream integration with LiveKit SDK",
      "AI content moderation using Amazon Rekognition",
      "Stripe payment gateway + Google Authentication",
      "Flutter mobile application included",
      "Deployed on Vercel (frontend) and Render (backend)",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "NestJS",
      "MongoDB",
      "Socket.IO",
      "LiveKit",
      "Cloudinary",
      "Flutter",
      "Stripe",
      "Firebase FCM",
    ],
    link: "https://cordigram.com",
    screenshots: Array.from({ length: 12 }, (_, i) => `/projects/cordigram/ss${i + 1}.png`),
    videos: [
      { title: "Part 1", id: "tf9XSTiwRig" },
      { title: "Part 2", id: "KiyZAB27B1s" },
      { title: "Part 3", id: "JPfYmIrZI-o" },
    ],
  },
  {
    id: "yfitops",
    title: "Yfitops",
    subtitle: "Music Streaming Platform",
    type: "Academic Project",
    year: "2025",
    score: "96/100",
    isBlue: false,
    description:
      "A music streaming ecosystem consisting of four role-based web applications: User, Artist, Admin, and Creator. Responsible for the User music streaming website and Creator podcast portal. Built audio playback with Howler.js and real-time functionality with Socket.IO on a Laravel backend.",
    highlights: [
      "Howler.js-powered audio playback engine",
      "Amazon S3 for media storage at scale",
      "PayPal subscription payment integration",
      "Deployed with Nginx on a VPS",
    ],
    stack: [
      "ReactJS",
      "Laravel",
      "MySQL",
      "Howler.js",
      "Socket.IO",
      "Amazon S3",
      "PayPal",
      "Nginx",
    ],
    link: null,
    screenshots: [1,2,3,4,5,6,7,11,12,14,16,18,19,20,21,22,23,24,25].map(n => `/projects/yfitops/ss${n}.jpg`),
    videos: [
      { title: "Part 1", id: "dJ8eQ7R47GI" },
      { title: "Part 2", id: "MH8glTFtiok" },
    ],
  },
];

function Lightbox({
  screenshots,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  screenshots: string[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-200 flex items-center justify-center bg-black/92 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center text-zinc-300 hover:text-zinc-50 hover:bg-zinc-700 transition-colors cursor-pointer backdrop-blur-sm z-10"
        aria-label="Close lightbox"
      >
        <XIcon size={18} />
      </button>

      {/* Counter */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-xs text-zinc-400 bg-zinc-900/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-zinc-700/50 font-mono pointer-events-none select-none">
        {index + 1} / {screenshots.length}
      </div>

      {/* Image */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={index}
          src={screenshots[index]}
          alt={`Screenshot ${index + 1}`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[90vw] max-h-[88vh] object-contain rounded-lg shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />
      </AnimatePresence>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center text-zinc-300 hover:text-zinc-50 hover:bg-zinc-700 transition-colors cursor-pointer backdrop-blur-sm"
        aria-label="Previous screenshot"
      >
        <CaretLeftIcon size={16} />
      </button>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center text-zinc-300 hover:text-zinc-50 hover:bg-zinc-700 transition-colors cursor-pointer backdrop-blur-sm"
        aria-label="Next screenshot"
      >
        <CaretRightIcon size={16} />
      </button>
    </motion.div>,
    document.body
  );
}

function ProjectCard({ project, index }: { project: ProjectData; index: number }) {
  const [media, setMedia] = useState<"screenshots" | "video">("screenshots");
  const [ssIndex, setSsIndex] = useState(0);
  const [videoIndex, setVideoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = () =>
    setSsIndex((i) => (i - 1 + project.screenshots.length) % project.screenshots.length);
  const next = () => setSsIndex((i) => (i + 1) % project.screenshots.length);

  const accentBg = project.isBlue
    ? "bg-sky-400 text-zinc-900 hover:bg-sky-300"
    : "bg-violet-400 text-zinc-900 hover:bg-violet-300";
  const accentText = project.isBlue ? "text-sky-400" : "text-violet-400";
  const accentDot = project.isBlue ? "bg-sky-400" : "bg-violet-400";
  const accentBadge = project.isBlue
    ? "bg-sky-400/10 text-sky-400 border-sky-400/20"
    : "bg-violet-400/10 text-violet-400 border-violet-400/20";
  const accentActiveTab = project.isBlue
    ? "bg-sky-400 text-zinc-900"
    : "bg-violet-400 text-zinc-900";

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="p-1.5 rounded-[1.75rem] bg-zinc-900/40 border border-zinc-800/70 hover:border-zinc-700/60 transition-colors duration-300"
    >
      <div className="rounded-[1.375rem] bg-zinc-900 border border-zinc-800/40 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%]">

          {/* Media panel */}
          <div className="relative bg-zinc-950 lg:min-h-115">

            {/* Tab switcher */}
            <div className="absolute top-3 left-3 z-20 flex gap-1.5">
              <button
                onClick={() => setMedia("screenshots")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm transition-all duration-200 cursor-pointer ${
                  media === "screenshots"
                    ? "bg-zinc-50 text-zinc-900"
                    : "bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 border border-zinc-700/50"
                }`}
              >
                <ImagesIcon size={11} />
                Screenshots
              </button>
              <button
                onClick={() => { setMedia("video"); setVideoIndex(0); }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm transition-all duration-200 cursor-pointer ${
                  media === "video"
                    ? "bg-zinc-50 text-zinc-900"
                    : "bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 border border-zinc-700/50"
                }`}
              >
                <PlayIcon size={11} />
                Watch Demo
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {media === "screenshots" ? (
                <motion.div
                  key="screenshots"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="h-72 sm:h-96 lg:h-full lg:min-h-115 relative"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={ssIndex}
                      src={project.screenshots[ssIndex]}
                      alt={`${project.title} screenshot ${ssIndex + 1}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="absolute inset-0 w-full h-full object-contain cursor-zoom-in"
                      onClick={() => setLightboxOpen(true)}
                    />
                  </AnimatePresence>

                  {/* Navigation */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                    <button
                      onClick={prev}
                      className="w-7 h-7 rounded-full bg-zinc-900/85 border border-zinc-700/60 flex items-center justify-center text-zinc-300 hover:text-zinc-50 hover:bg-zinc-800 transition-colors backdrop-blur-sm cursor-pointer"
                      aria-label="Previous screenshot"
                    >
                      <CaretLeftIcon size={12} />
                    </button>
                    <button
                      onClick={next}
                      className="w-7 h-7 rounded-full bg-zinc-900/85 border border-zinc-700/60 flex items-center justify-center text-zinc-300 hover:text-zinc-50 hover:bg-zinc-800 transition-colors backdrop-blur-sm cursor-pointer"
                      aria-label="Next screenshot"
                    >
                      <CaretRightIcon size={12} />
                    </button>
                    <span className="text-xs text-zinc-400 bg-zinc-900/85 backdrop-blur-sm px-2 py-0.5 rounded-full border border-zinc-700/50 font-mono">
                      {ssIndex + 1}/{project.screenshots.length}
                    </span>
                  </div>

                  <div className="absolute top-10 right-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${project.isBlue ? "bg-sky-400 text-zinc-900" : "bg-violet-400 text-zinc-900"}`}>
                      {project.score}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="pt-12 px-4 pb-4 flex flex-col gap-3"
                >
                  {project.videos.length > 1 && (
                    <div className="flex gap-1.5 flex-wrap">
                      {project.videos.map((v, i) => (
                        <button
                          key={i}
                          onClick={() => setVideoIndex(i)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                            videoIndex === i
                              ? accentActiveTab
                              : "bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-700/50"
                          }`}
                        >
                          {v.title}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="rounded-xl overflow-hidden border border-zinc-700/40 bg-zinc-800">
                    <iframe
                      key={`${project.id}-${videoIndex}`}
                      src={`https://www.youtube.com/embed/${project.videos[videoIndex].id}?rel=0&modestbranding=1`}
                      title={`${project.title} Demo ${project.videos[videoIndex].title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                      className="w-full aspect-video"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Content panel */}
          <div className="p-7 lg:p-9 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <div className="text-xs text-zinc-600 mb-1.5">
                    {project.type} &middot; {project.year}
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-50 tracking-tight leading-none mb-1.5">
                    {project.title}
                  </h3>
                  <p className={`text-sm font-medium ${accentText}`}>{project.subtitle}</p>
                </div>
                <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full border mt-0.5 ${accentBadge}`}>
                  {project.score}
                </span>
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed mb-5">{project.description}</p>

              <ul className="space-y-1.5 mb-5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-xs text-zinc-500">
                    <span className={`w-1 h-1 rounded-full shrink-0 mt-1.5 ${accentDot}`} />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-xs rounded-md bg-zinc-800 text-zinc-500 border border-zinc-700/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${accentBg}`}
                >
                  Visit Site
                  <span className="w-5 h-5 rounded-full bg-zinc-900/15 flex items-center justify-center group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200">
                    <ArrowUpRightIcon size={11} weight="bold" />
                  </span>
                </a>
              ) : (
                null
              )}
              <a
                href="https://github.com/NguyenKhanhAn-Sora"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm text-zinc-400 border border-zinc-700/60 hover:border-zinc-600 hover:text-zinc-200 transition-colors duration-200"
              >
                <GithubLogoIcon size={15} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            screenshots={project.screenshots}
            index={ssIndex}
            onClose={() => setLightboxOpen(false)}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 border-t border-zinc-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-50 mb-3">
            Featured Projects
          </h2>
          <p className="text-zinc-500 max-w-[55ch]">
            Two complete platforms built during academic training, each delivering real features to
            real users and scored in the high 90s.
          </p>
        </motion.div>

        <div className="flex flex-col gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
