import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Inter,
  JetBrains_Mono,
  Playfair_Display,
} from "next/font/google";
import { siteConfig } from "@/data/data";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — AI Engineer & Full-Stack Developer`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Portfolio of Aditya Singhal — AI Engineer, Full-Stack Developer, and Frontend Engineer (React / Next.js) based in Ludhiana, India. Building AI products that ship.",
  keywords: [
    "Aditya Singhal",
    "AI Engineer India",
    "Full Stack Developer",
    "Frontend Engineer React Next.js",
    "FastAPI",
    "Django",
    "React Native",
    "WebRTC LiveKit",
    "Generative AI",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.siteUrl }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} Portfolio`,
    title: `${siteConfig.name} — I build AI products that ship`,
    description:
      "AI Engineer, Full-Stack Developer & React/Next.js Frontend Engineer. Explore case studies across Agritech PWAs, Voice AI FinTech, and Real-Time EdTech.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — AI Engineer & Full-Stack Developer`,
    description:
      "I build AI products that ship. Next.js, FastAPI, Django, React Native, ML pipelines & Generative AI.",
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
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    jobTitle: "AI Engineer & Full-Stack Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ludhiana",
      addressRegion: "Punjab",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Lovely Professional University",
    },
    sameAs: [
      "https://github.com/adi-0903",
      "https://www.linkedin.com/in/aditya1803",
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Computer Vision",
      "YOLOv8",
      "FaceNet",
      "DeepFace",
      "Gemini Vision",
      "Llama 3",
      "Python",
      "Django REST Framework",
      "React",
      "Next.js",
      "React Native",
      "PostgreSQL",
      "Redis",
      "Elasticsearch",
      "Celery",
      "Generative AI",
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${displayFont.variable} ${sansFont.variable} ${monoFont.variable} ${serifFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <GoogleAnalytics />
      </head>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
