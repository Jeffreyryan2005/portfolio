import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jeffrey Ryan — Software Developer & AI Builder",
  description:
    "Jeffrey Ryan is a Software Developer and Computer Science Engineering student specializing in production web systems, Zoho extensions, and AI applications. 1st Place Winner at VISAI 2026 Hackathon.",
  keywords: [
    "Jeffrey Ryan",
    "Jeffrey Ryan R",
    "Software Developer",
    "Full Stack Developer",
    "Zoho Marketplace",
    "Next.js",
    "FastAPI",
    "Python",
    "VISAI 2026",
    "Portfolio",
  ],
  authors: [{ name: "Jeffrey Ryan" }],
  icons: {
    icon: [
      { url: "/icon.png" },
      { url: "/apple-icon.png", rel: "apple-touch-icon" },
    ],
  },
  openGraph: {
    title: "Jeffrey Ryan — Software Developer & AI Builder",
    description:
      "Software Developer specializing in production web systems, Zoho extensions, and AI applications. 4x Intern & VISAI '26 Winner.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeffrey Ryan — Software Developer & AI Builder",
    description:
      "Software Developer specializing in production web systems, Zoho extensions, and AI applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/icon.png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-[family-name:var(--font-inter)] antialiased bg-[#030303] text-white selection:bg-white/20 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
