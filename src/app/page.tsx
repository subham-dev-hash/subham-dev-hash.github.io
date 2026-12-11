import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { TelemetryStrip } from "@/components/TelemetryStrip";
import { OfflineToggle } from "@/components/OfflineToggle";
import { CommandPalette } from "@/components/CommandPalette";
import { Hero } from "@/components/Hero";
import { AlmanacDivider } from "@/components/AlmanacDivider";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { TechStackSection } from "@/components/TechStackSection";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { ContactSection } from "@/components/ContactSection";

const MorrisBoard = dynamic(
  () => import("@/components/MorrisBoard").then((mod) => mod.MorrisBoard)
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F6F2E9] text-[#161614]">
      <Navbar />
      <TelemetryStrip
        rightSlot={
          <div className="flex items-center gap-2">
            <OfflineToggle />
            <CommandPalette showTrigger />
          </div>
        }
      />
      <main>
        <Hero />
        <ProjectsSection />
        <AlmanacDivider label="Playable Proof" />
        <MorrisBoard />
        <AlmanacDivider label="Experience" />
        <ExperienceSection />
        <AlmanacDivider label="Stack" />
        <TechStackSection />
        <AlmanacDivider label="Open Source" />
        <OpenSourceSection />
      </main>
      <ContactSection />
    </div>
  );
}
