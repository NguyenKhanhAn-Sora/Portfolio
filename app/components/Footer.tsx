"use client";

import { GithubLogoIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 py-9">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-700">
            &copy; 2026 Nguyen Khanh An. Built with Next.js &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/NguyenKhanhAn-Sora"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-700 hover:text-zinc-400 transition-colors duration-200"
              aria-label="GitHub profile"
            >
              <GithubLogoIcon size={18} />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nguyenkhanhan1803@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-700 hover:text-zinc-400 transition-colors duration-200"
              aria-label="Send email"
            >
              <EnvelopeSimpleIcon size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
