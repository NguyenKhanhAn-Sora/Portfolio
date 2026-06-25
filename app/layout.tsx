import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nguyen Khanh An | Fullstack Web Developer",
  description:
    "Portfolio of Nguyen Khanh An - a Fullstack Web Developer skilled in Next.js, NestJS, React, and modern web technologies. Open to work.",
  keywords: [
    "Fullstack Developer",
    "Web Developer",
    "Next.js",
    "NestJS",
    "React",
    "Laravel",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-zinc-950 text-zinc-50 min-h-screen">{children}</body>
    </html>
  );
}
