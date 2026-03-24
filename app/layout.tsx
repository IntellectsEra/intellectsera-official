import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IntellectsEra – Innovative Digital Agency, Your Tech Partner",
  description:
    "Empowering businesses with custom software, impactful design, digital marketing, and AI-first EdTech solutions. Partner with IntellectsEra to build what’s next.",
  keywords: [
    "custom software development",
    "IT solutions company",
    "digital agency",
    "UI UX design",
    "digital marketing",
    "EdTech development",
    "AI learning platform",
    "IntellectsEra Technologies",
    "web development company",
    "mobile app development",
  ],
  authors: [{ name: "IntellectsEra Technologies" }],
  creator: "IntellectsEra Technologies",
  robots: "index, follow",
  metadataBase: new URL("https://intellectsera.com"),
  openGraph: {
    title: "IntellectsEra Technologies | IT Solutions & Digital Agency",
    description:
      "We help startups and enterprises scale with custom software, modern design, performance marketing, and AI-powered EdTech.",
    url: "https://intellectsera.com",
    siteName: "IntellectsEra Technologies",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IntellectsEra Technologies | IT Solutions & Digital Agency",
    description:
      "Build custom software, brand-first websites, and AI-ready EdTech platforms with IntellectsEra.",
    creator: "@intellectsera",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
