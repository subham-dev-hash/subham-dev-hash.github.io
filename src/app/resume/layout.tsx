import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Resume — ${PROFILE.name} (${PROFILE.role})`,
  description:
    "Printable and downloadable engineering resume of Subham Sahoo: 3+ years across offline-first React Native apps, Node.js/TypeScript backends, Three.js CAD, and AWS.",
  openGraph: {
    title: `Resume — ${PROFILE.name}`,
    description:
      "Full-Stack & React Native Product Engineer resume: production mobile apps, distributed backends, and cloud infrastructure.",
    url: "https://subham-dev-hash.github.io/resume/",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `Resume — ${PROFILE.name}`,
    description:
      "Full-Stack & React Native Product Engineer resume: production mobile apps, distributed backends, and cloud infrastructure.",
    images: ["/og-image.png"],
  },
};

export default function ResumeLayout({ children }: { children: ReactNode }) {
  return children;
}
