"use client";

import { useCallback, useEffect, useState } from "react";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { LatinMarquee } from "@/components/LatinMarquee";
import { LaurelCursor } from "@/components/LaurelCursor";
import { ProjectsColosseum } from "@/components/ProjectsColosseum";
import { SkillsSection } from "@/components/SkillsSection";
import { StoneCurtain } from "@/components/StoneCurtain";
import { showRomanToast, spawnLaurelRain } from "@/lib/romanEffects";

export function PortfolioPage() {
  const [triumphActive, setTriumphActive] = useState(false);

  const triggerTriumph = useCallback(() => {
    showRomanToast("AVE IVAN! THE SENATE PROCLAIMS TRIUMPH", 3200);
    setTriumphActive(true);
    spawnLaurelRain();
    window.setTimeout(() => setTriumphActive(false), 2200);
  }, []);

  useEffect(() => {
    let keyBuffer = "";
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      keyBuffer = (keyBuffer + String(e.key || "").toLowerCase()).slice(-4);
      if (keyBuffer === "spqr") {
        keyBuffer = "";
        triggerTriumph();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [triggerTriumph]);

  return (
    <>
      <StoneCurtain />
      <LaurelCursor />

      <div className="min-h-screen flex flex-col wine-masonry">
        <Header onTriggerTriumph={triggerTriumph} />

        <main className="flex-1">
          <HeroSection />
          <ProjectsColosseum triumphActive={triumphActive} />
          <LatinMarquee />
          <ExperienceTimeline />
          <SkillsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
