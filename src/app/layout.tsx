import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { PROFILE } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://subham-dev-hash.github.io"),
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description: PROFILE.summary,
  keywords: [
    "Subham Sahoo",
    "React Native Engineer",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "Node.js",
    "AWS",
    "Three.js",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
    url: "https://subham-dev-hash.github.io/",
    siteName: PROFILE.name,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
    images: ["/og-image.png"],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: "https://subham-dev-hash.github.io/",
  email: `mailto:${PROFILE.email}`,
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Balasore",
    addressRegion: "Odisha",
    addressCountry: "IN",
  },
  knowsAbout: [
    "React Native",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Three.js",
    "SQLite",
    "BullMQ",
    "AWS",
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
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased selection:bg-sky-500/30 selection:text-sky-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
