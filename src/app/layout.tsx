import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Edward Daniel | Computer Science @ BINUS & Full-Stack Developer",
  description:
    "Portfolio of Edward Daniel — Computer Science undergraduate at BINUS University & former Freshman Leader (FL) & Freshman Partner (FP). Building full-stack web applications, interactive 3D Three.js portals, Android companion apps, and UI/UX systems.",
  keywords: [
    "Edward Daniel",
    "BINUS University",
    "Computer Science",
    "Freshman Leader",
    "Full-Stack Developer",
    "Frontend Developer",
    "Mobile Developer",
    "Website Rolleum",
    "DnD Companion",
    "Sinar Abadi",
    "DeBouquets",
    "CanopyMembrane",
    "Takarasa",
    "React",
    "Next.js",
    "TypeScript",
    "Three.js",
    "Kotlin",
    "Laravel",
    "Tailwind CSS",
  ],
  authors: [{ name: "Edward Daniel" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="obsidian"
      suppressHydrationWarning
      className={`${cinzel.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]"
      >
        <noscript>
          <style>{`[data-reveal-item]{opacity:1!important;translate:none!important}.dungeon-wipe{clip-path:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
