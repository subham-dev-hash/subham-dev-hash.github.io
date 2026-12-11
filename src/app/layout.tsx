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
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
    url: "https://subham-dev-hash.github.io",
    siteName: PROFILE.name,
    type: "website",
  },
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
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
