"use client";

import { useEffect, useRef, useState } from "react";
import { HYPOGEUM_SECRET, PROJECTS } from "@/data/portfolio";
import {
  prefersReducedMotion,
  showRomanToast,
  spawnConfetti,
  spawnLaurelBurst,
} from "@/lib/romanEffects";

interface ProjectsColosseumProps {
  triumphActive: boolean;
}

const CROWD_SLOTS = Array.from({ length: 12 }, (_, idx) => ({
  id: idx,
  headFill: idx % 2 === 0 ? "#d4a84b" : "#d8c8a6",
  bodyFill: idx % 2 === 0 ? "#d8c8a6" : "#d4a84b",
  desktopOnly: idx >= 6,
}));

const MIDDLE_ARCHES = Array.from({ length: 12 }, (_, idx) => ({
  id: idx,
  desktopOnly: idx >= 6,
}));

export function ProjectsColosseum({ triumphActive }: ProjectsColosseumProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const [verdictStatus, setVerdictStatus] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const [crowdCheer, setCrowdCheer] = useState(false);
  const [arenaBounceKey, setArenaBounceKey] = useState(0);
  const [arenaShakeKey, setArenaShakeKey] = useState(0);

  const facadeRef = useRef<HTMLDivElement>(null);
  const crowdTierRef = useRef<HTMLDivElement>(null);
  const crowdFigureRefs = useRef<(SVGSVGElement | null)[]>([]);
  const verdictUpRef = useRef<HTMLButtonElement>(null);

  const activeProject = secretUnlocked ? HYPOGEUM_SECRET : PROJECTS[selectedIndex];

  useEffect(() => {
    const facade = facadeRef.current;
    if (!facade || typeof IntersectionObserver === "undefined") {
      setIsBuilding(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsBuilding(true);
            observer.unobserve(facade);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(facade);
    return () => observer.disconnect();
  }, []);

  const handleSelectProject = (index: number, buttonEl: HTMLButtonElement) => {
    setSecretUnlocked(false);
    setSelectedIndex(index);
    setVerdictStatus("");
    setArenaBounceKey((k) => k + 1);
    spawnLaurelBurst(buttonEl);
  };

  const handleVerdictUp = () => {
    setVerdictStatus("The Senate approves!");
    spawnConfetti(verdictUpRef.current);
    if (!prefersReducedMotion()) {
      setCrowdCheer(false);
      requestAnimationFrame(() => setCrowdCheer(true));
    }
  };

  const handleVerdictDown = () => {
    setVerdictStatus("Back to the quarry!");
    if (!prefersReducedMotion()) {
      setArenaShakeKey((k) => k + 1);
    }
  };

  const handleCrowdMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    crowdFigureRefs.current.forEach((fig) => {
      if (!fig) return;
      const r = fig.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 140) {
        const lift = -Math.round((1 - dist / 140) * 6);
        fig.style.transform = `translateY(${lift}px)`;
      } else {
        fig.style.transform = "translateY(0)";
      }
    });
  };

  const handleCrowdMouseLeave = () => {
    crowdFigureRefs.current.forEach((fig) => {
      if (fig) fig.style.transform = "translateY(0)";
    });
  };

  const handleUnlockSecret = () => {
    setSecretUnlocked(true);
    setVerdictStatus("");
    setArenaBounceKey((k) => k + 1);
    showRomanToast("SECRET GATE V: THE HYPOGEUM UNLOCKED", 2600);
  };

  return (
    <section
      id="projects"
      className="dusk-sky border-b border-laurel-gold py-gutter-xl md:py-section px-gutter-md md:px-gutter-lg"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-gutter-lg md:mb-gutter-xl">
          <h2
            onDoubleClick={handleUnlockSecret}
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-travertine-stone uppercase hero-relief cursor-pointer select-none"
          >
            The Colosseum of Work
          </h2>
        </div>

        {/* COLOSSEUM FACADE (3 STACKED TIERS) */}
        <div
          ref={facadeRef}
          id="colosseum-facade"
          className={`colosseum-facade stone-masonry border-2 border-laurel-gold rounded-none overflow-hidden ${
            isBuilding ? "is-building" : ""
          }`}
        >
          {/* Crowning Cornice */}
          <div className="build-top-tier h-2 md:h-3 bg-stone-mid border-b border-mortar-light" />

          {/* TOP TIER: Attic windows with silhouetted crowd figures */}
          <div
            ref={crowdTierRef}
            id="crowd-tier"
            onMouseMove={handleCrowdMouseMove}
            onMouseLeave={handleCrowdMouseLeave}
            className={`build-top-tier px-gutter-sm md:px-gutter-md py-gutter-xs md:py-gutter-sm border-b-2 border-laurel-gold ${
              crowdCheer ? "crowd-cheer" : ""
            }`}
          >
            <div className="grid grid-cols-6 md:grid-cols-12 gap-gutter-xs md:gap-gutter-sm items-center">
              {CROWD_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className={`${
                    slot.desktopOnly ? "hidden md:flex" : "flex"
                  } h-5 md:h-6 bg-wine-black border border-mortar-light mx-auto w-5 md:w-6 items-end justify-center overflow-hidden`}
                >
                  <svg
                    ref={(el) => {
                      crowdFigureRefs.current[slot.id] = el;
                    }}
                    className="crowd-figure w-3.5 h-3.5 md:w-4 md:h-4"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <circle cx="8" cy="5" r="2.5" fill={slot.headFill} />
                    <path d="M3 16 C3 10 13 10 13 16 Z" fill={slot.bodyFill} />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          {/* MIDDLE TIER: Decorative dark arches */}
          <div className="build-middle-tier px-gutter-sm md:px-gutter-md pt-gutter-xs md:pt-gutter-sm pb-0 border-b-2 border-laurel-gold">
            <div className="grid grid-cols-6 md:grid-cols-12 gap-gutter-xs md:gap-gutter-sm items-end">
              {MIDDLE_ARCHES.map((arch) => (
                <div
                  key={arch.id}
                  className={`${
                    arch.desktopOnly ? "hidden md:block" : ""
                  } h-9 md:h-12 arch-portal border-t border-x border-mortar-light`}
                />
              ))}
            </div>
          </div>

          {/* BOTTOM TIER: 4 Project Gates with sliding wooden doors */}
          <div className="build-bottom-tier px-gutter-sm md:px-gutter-lg pt-gutter-md md:pt-gutter-lg pb-0">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm md:gap-gutter-lg items-end">
              {PROJECTS.map((proj, idx) => {
                const isSelected = !secretUnlocked && selectedIndex === idx;
                return (
                  <button
                    key={proj.gateNumber}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={(e) => handleSelectProject(idx, e.currentTarget)}
                    className={`arch-gate group flex flex-col items-center cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-imperial-purple ${
                      triumphActive ? "is-triumph" : ""
                    }`}
                  >
                    <span className="arch-keystone font-label text-label-sm px-gutter-sm py-gutter-xs mb-gutter-xs border border-mortar-light bg-wine-black text-laurel-gold transition-all duration-torch-glow">
                      {proj.gateNumber}
                    </span>
                    <div className="arch-portal w-full h-36 md:h-44 border-t-2 border-x-2 border-mortar-light flex flex-col items-center justify-center px-gutter-xs text-center">
                      <div className="wooden-gate" aria-hidden="true" />
                      <svg
                        className="gate-soldier absolute bottom-0 left-1.5 z-20 w-7 h-11 md:w-8 md:h-12 pointer-events-none"
                        viewBox="0 0 36 54"
                        aria-hidden="true"
                      >
                        <line
                          x1="30"
                          y1="4"
                          x2="30"
                          y2="52"
                          stroke="#d8c8a6"
                          strokeWidth="1.8"
                        />
                        <polygon points="30,0 27.5,7 32.5,7" fill="#d4a84b" />
                        <path
                          d="M11 8 Q18 2 25 8 L23 12 L13 12 Z"
                          fill="#d98a3c"
                          stroke="#1c1018"
                          strokeWidth="1"
                        />
                        <path
                          d="M12 12 C12 8 24 8 24 12 L25 18 L11 18 Z"
                          fill="#d4a84b"
                          stroke="#1c1018"
                          strokeWidth="1"
                        />
                        <rect x="14" y="18" width="8" height="4" fill="#d8c8a6" />
                        <rect
                          x="11"
                          y="22"
                          width="14"
                          height="16"
                          fill="#d4a84b"
                          stroke="#1c1018"
                          strokeWidth="1"
                        />
                        <rect
                          x="12"
                          y="38"
                          width="12"
                          height="5"
                          fill="#9b327a"
                          stroke="#1c1018"
                          strokeWidth="1"
                        />
                        <rect
                          x="13"
                          y="43"
                          width="4"
                          height="9"
                          fill="#d8c8a6"
                          stroke="#1c1018"
                          strokeWidth="1"
                        />
                        <rect
                          x="19"
                          y="43"
                          width="4"
                          height="9"
                          fill="#d8c8a6"
                          stroke="#1c1018"
                          strokeWidth="1"
                        />
                        <rect
                          x="4"
                          y="21"
                          width="13"
                          height="22"
                          rx="1"
                          fill="#4a1a3a"
                          stroke="#d4a84b"
                          strokeWidth="1.5"
                        />
                        <circle cx="10.5" cy="32" r="2.5" fill="#d4a84b" />
                      </svg>
                      <span className="arch-gate-title relative z-10 font-label text-label-sm text-laurel-gold uppercase leading-tight">
                        {proj.shortTitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stone Plinth Base */}
          <div className="build-plinth h-3 md:h-4 bg-stone-dark border-t-2 border-mortar-light" />
        </div>

        {/* ARENA PANEL */}
        <article
          key={`${arenaBounceKey}-${arenaShakeKey}`}
          id="arena-panel"
          className={`bg-arena-sand text-on-arena-sand border-2 border-laurel-gold rounded-none p-gutter-lg md:p-gutter-xl mt-gutter-lg ${
            arenaShakeKey > 0 && arenaBounceKey === 0 ? "hero-impact-shake" : ""
          } ${arenaBounceKey > 0 ? "arena-bounce" : ""}`}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-gutter-md border-b border-mortar-light pb-gutter-md mb-gutter-md">
            <div>
              <p
                id="arena-meta"
                className="font-label text-label-md text-wine-black uppercase mb-gutter-xs"
              >
                {activeProject.gate}
              </p>
              <h3
                id="arena-title"
                className="font-headline text-title-lg md:text-headline-md text-imperial-purple uppercase"
              >
                {activeProject.title}
              </h3>
            </div>
            <a
              id="arena-link"
              href={activeProject.url}
              target={activeProject.url.startsWith("http") ? "_blank" : undefined}
              rel={
                activeProject.url.startsWith("http")
                  ? "noreferrer noopener"
                  : undefined
              }
              className="playful-btn inline-flex items-center gap-gutter-xs font-label text-label-md text-imperial-purple uppercase border-b-2 border-imperial-purple pb-gutter-xs hover:text-wine-black hover:border-wine-black shrink-0 self-start"
            >
              <span>View the project</span>
              <svg
                viewBox="0 0 20 20"
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>

          <p
            id="arena-desc"
            className="font-body text-body-md text-on-arena-sand max-w-prose mb-gutter-lg text-pretty"
          >
            {activeProject.desc}
          </p>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
            <div id="arena-tags" className="flex flex-wrap items-center gap-gutter-sm">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full border border-imperial-purple text-imperial-purple font-label uppercase"
                >
                  <span className="text-label-md">{tag}</span>
                </span>
              ))}
            </div>

            {/* Emperor's Verdict */}
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <span className="font-label text-label-md text-wine-black uppercase">
                Emperor&apos;s Verdict:
              </span>
              <button
                ref={verdictUpRef}
                id="verdict-up"
                type="button"
                onClick={handleVerdictUp}
                aria-label="Emperor's verdict: thumbs up"
                className="playful-btn inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs border border-imperial-purple bg-wine-black text-laurel-gold rounded-chisel cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.17 1 6.59 7.59C6.22 7.95 6 8.45 6 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                </svg>
              </button>
              <button
                id="verdict-down"
                type="button"
                onClick={handleVerdictDown}
                aria-label="Emperor's verdict: thumbs down"
                className="playful-btn inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs border border-imperial-purple bg-transparent text-imperial-purple rounded-chisel cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L10.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
                </svg>
              </button>
              {verdictStatus ? (
                <span
                  id="verdict-status"
                  className="font-label text-label-sm md:text-label-md text-imperial-purple uppercase"
                >
                  {verdictStatus}
                </span>
              ) : null}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
