import type { Metadata } from "next";
import { Inter, Outfit, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ryan — Software Developer & CS Engineering Student",
  description:
    "Portfolio of Jeffrey Ryan R — Computer Science Engineering student with hands-on experience in software development, enterprise API integrations, and AI-powered applications.",
  keywords: [
    "Ryan",
    "Software Developer",
    "Portfolio",
    "React",
    "Next.js",
    "Python",
    "Full Stack",
    "Computer Science",
  ],
  authors: [{ name: "Jeffrey Ryan R" }],
  openGraph: {
    title: "Ryan — Software Developer & CS Engineering Student",
    description:
      "Portfolio of Jeffrey Ryan R — CS Engineering student skilled in Python, JavaScript, React, Node.js, FastAPI, and PostgreSQL.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryan — Software Developer & CS Engineering Student",
    description:
      "Portfolio of Jeffrey Ryan R — CS Engineering student skilled in Python, JavaScript, React, Node.js, FastAPI, and PostgreSQL.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${firaCode.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
