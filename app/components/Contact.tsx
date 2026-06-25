"use client";

import { motion } from "motion/react";
import {
  EnvelopeSimpleIcon,
  PhoneIcon,
  GithubLogoIcon,
  MapPinIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";

const contactItems = [
  {
    icon: EnvelopeSimpleIcon,
    label: "Email",
    value: "nguyenkhanhan1803@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=nguyenkhanhan1803@gmail.com",
  },
  {
    icon: PhoneIcon,
    label: "Phone",
    value: "(+84) 36 208 4314",
    href: "tel:+84362084314",
  },
  {
    icon: GithubLogoIcon,
    label: "GitHub",
    value: "NguyenKhanhAn-Sora",
    href: "https://github.com/NguyenKhanhAn-Sora",
  },
  {
    icon: MapPinIcon,
    label: "Location",
    value: "Ho Chi Minh City, Vietnam",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 border-t border-zinc-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-50 mb-5 leading-[1.08]">
              Let's build
              <br />
              something{" "}
              <span className="text-sky-400">together.</span>
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-9 max-w-[48ch]">
              I am actively looking for my first professional role as a Fullstack, Frontend, or
              Backend Developer. If you have an opportunity that fits, I would love to connect.
            </p>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nguyenkhanhan1803@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-sky-400 text-zinc-900 font-semibold text-sm hover:bg-sky-300 transition-colors duration-200 active:scale-[0.98]"
            >
              Send me an email
              <span className="w-6 h-6 rounded-full bg-zinc-900/15 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowRightIcon size={12} weight="bold" />
              </span>
            </a>
          </motion.div>

          <div className="flex flex-col gap-2.5">
            {contactItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http") ? "noopener noreferrer" : undefined
                    }
                    className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700/60 transition-colors duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700/50 flex items-center justify-center shrink-0 group-hover:bg-sky-400/8 group-hover:border-sky-400/25 transition-colors duration-200">
                      <item.icon
                        size={18}
                        className="text-zinc-500 group-hover:text-sky-400 transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <div className="text-[11px] text-zinc-600 mb-0.5">{item.label}</div>
                      <div className="text-sm text-zinc-300 font-medium">{item.value}</div>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900 border border-zinc-800/80">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 border border-zinc-700/50 flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-zinc-500" />
                    </div>
                    <div>
                      <div className="text-[11px] text-zinc-600 mb-0.5">{item.label}</div>
                      <div className="text-sm text-zinc-300 font-medium">{item.value}</div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
