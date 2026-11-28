"use client";

import { useEffect, useRef, useState } from "react";
import { Colosseum3DViewer } from "@/components/Colosseum3DViewer";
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

export function ProjectsColosseum({ triumphActive }: ProjectsColosseumProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const [verdictStatus, setVerdictStatus] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const [crowdCheer, setCrowdCheer] = useState(false);
  const [arenaBounceKey, setArenaBounceKey] = useState(0);
  const [arenaShakeKey, setArenaShakeKey] = useState(0);

  const facadeRef = useRef<HTMLDivElement>(null);
  const verdictUpRef = useRef<HTMLButtonElement>(null);

  const activeProject = secretUnlocked ? HYPOGEUM_SECRET : PROJECTS[selectedIndex];

  useEffect(() => {
    const facade = facadeRef.current;
    if (!facade || typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setIsBuilding(true));
      return () => cancelAnimationFrame(raf);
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

        {/* COLOSSEUM FACADE (Curved elliptical perspective SVG + 4 guarded ground gates) */}
        <div
          ref={facadeRef}
          id="colosseum-facade"
          className={`colosseum-facade relative ${isBuilding ? "is-building" : ""}`}
        >
          {/* Curved 4-tier Colosseum upper silhouette with punched-out sky arches & diagonal break */}
          <div
            id="crowd-tier"
            className={`build-top-tier relative w-full overflow-hidden -mb-1 ${
              crowdCheer ? "crowd-cheer" : ""
            }`}
          >
            <svg
              viewBox="0 0 1000 250"
              className="w-full h-auto block"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="travertineCurveD"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#9e8d6c" />
                  <stop offset="22%" stopColor="#d8c8a6" />
                  <stop offset="42%" stopColor="#c6b490" />
                  <stop offset="72%" stopColor="#b59d79" />
                  <stop offset="100%" stopColor="#877355" />
                </linearGradient>
                <linearGradient
                  id="innerRingToneD"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#9b8266" />
                  <stop offset="55%" stopColor="#b59877" />
                  <stop offset="100%" stopColor="#7d674f" />
                </linearGradient>
                <linearGradient
                  id="amberArchGlowD"
                  x1="0%"
                  y1="100%"
                  x2="0%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#eb9949" />
                  <stop offset="45%" stopColor="#8e4f00" />
                  <stop offset="100%" stopColor="#1c1018" />
                </linearGradient>
                <mask id="skyArchesMaskD">
                  <rect x="0" y="0" width="1000" height="250" fill="white" />
                  <path
                    d="M58 170 L58 142 A14 14 0 0 1 86 142 L86 164 Z"
                    fill="black"
                  />
                  <path
                    d="M114 156 L114 125 A16 16 0 0 1 146 125 L146 149 Z"
                    fill="black"
                  />
                  <path
                    d="M176 142 L176 108 A18 18 0 0 1 212 108 L212 135 Z"
                    fill="black"
                  />
                  <path
                    d="M244 129 L244 95 A18 18 0 0 1 280 95 L280 123 Z"
                    fill="black"
                  />
                  <path
                    d="M312 120 L312 88 A17 17 0 0 1 346 88 L346 117 Z"
                    fill="black"
                  />
                  <rect x="640" y="114" width="14" height="16" fill="black" />
                  <rect x="730" y="118" width="13" height="15" fill="black" />
                  <rect x="815" y="126" width="11" height="14" fill="black" />
                  <path
                    d="M518 170 L518 140 A17 17 0 0 1 552 140 L552 170 Z"
                    fill="black"
                  />
                  <path
                    d="M680 170 L680 144 A15 15 0 0 1 710 144 L710 170 Z"
                    fill="black"
                  />
                  <path
                    d="M748 172 L748 147 A14 14 0 0 1 776 147 L776 172 Z"
                    fill="black"
                  />
                </mask>
              </defs>

              {/* RIGHT LOWER INNER RING */}
              <g mask="url(#skyArchesMaskD)">
                <path
                  d="M405 112 Q670 92 972 152 L982 250 L405 250 Z"
                  fill="url(#innerRingToneD)"
                  stroke="#d4a84b"
                  strokeWidth="1.8"
                />
                <path
                  d="M448 174 L448 144 A17 17 0 0 1 482 144 L482 174 Z"
                  fill="url(#amberArchGlowD)"
                  stroke="#d4a84b"
                  strokeWidth="1"
                />
                <path
                  d="M584 172 L584 143 A16 16 0 0 1 616 143 L616 172 Z"
                  fill="url(#amberArchGlowD)"
                  stroke="#d4a84b"
                  strokeWidth="1"
                />
                <path
                  d="M810 176 L810 152 A13 13 0 0 1 836 152 L836 176 Z"
                  fill="url(#amberArchGlowD)"
                  stroke="#d4a84b"
                  strokeWidth="1"
                />
                <path
                  d="M862 179 L862 156 A12 12 0 0 1 886 156 L886 179 Z"
                  fill="url(#amberArchGlowD)"
                  stroke="#d4a84b"
                  strokeWidth="1"
                />
                <path
                  d="M910 183 L910 162 A11 11 0 0 1 932 162 L932 183 Z"
                  fill="url(#amberArchGlowD)"
                  stroke="#d4a84b"
                  strokeWidth="1"
                />
                <path
                  d="M405 136 Q675 118 974 170"
                  fill="none"
                  stroke="#d4a84b"
                  strokeWidth="1.5"
                />
              </g>

              {/* LEFT TALL OUTER WING (4-story curved wall with diagonal ruin break) */}
              <g mask="url(#skyArchesMaskD)">
                <path
                  d="M36 126 Q175 26 334 14 L348 14 L362 42 L374 46 L390 92 L404 98 L424 166 L432 250 L18 250 Z"
                  fill="url(#travertineCurveD)"
                  stroke="#d4a84b"
                  strokeWidth="2"
                />
                <path
                  d="M32 142 Q175 46 364 44"
                  fill="none"
                  stroke="#d4a84b"
                  strokeWidth="2"
                />
                <path
                  d="M26 178 Q185 108 404 102"
                  fill="none"
                  stroke="#d4a84b"
                  strokeWidth="2"
                />
                <rect
                  x="86"
                  y="102"
                  width="12"
                  height="14"
                  fill="#1c1018"
                  stroke="#837658"
                  strokeWidth="1"
                />
                <rect
                  x="148"
                  y="76"
                  width="14"
                  height="16"
                  fill="#1c1018"
                  stroke="#837658"
                  strokeWidth="1"
                />
                <rect
                  x="216"
                  y="55"
                  width="15"
                  height="17"
                  fill="#1c1018"
                  stroke="#837658"
                  strokeWidth="1"
                />
                <rect
                  x="286"
                  y="42"
                  width="14"
                  height="16"
                  fill="#1c1018"
                  stroke="#837658"
                  strokeWidth="1"
                />
              </g>

              {/* Crowd figures in the intact attic windows */}
              <g className="crowd-figure">
                <circle cx="155" cy="84" r="2.2" fill="#d4a84b" />
                <path d="M150 92 C150 87 160 87 160 92 Z" fill="#d8c8a6" />
              </g>
              <g className="crowd-figure">
                <circle cx="223.5" cy="63" r="2.2" fill="#d8c8a6" />
                <path d="M218 72 C218 67 229 67 229 72 Z" fill="#d4a84b" />
              </g>
              <g className="crowd-figure">
                <circle cx="293" cy="50" r="2.2" fill="#d4a84b" />
                <path d="M288 58 C288 53 298 53 298 58 Z" fill="#d8c8a6" />
              </g>

              {/* TIER 2 FULL SWEEPING ARCADE */}
              <path
                d="M18 250 L22 192 Q280 158 510 166 Q760 172 982 196 L988 250 Z"
                fill="url(#travertineCurveD)"
                stroke="#d4a84b"
                strokeWidth="2"
              />
              <path
                d="M21 198 Q280 165 510 172 Q760 178 983 202"
                fill="none"
                stroke="#d4a84b"
                strokeWidth="1.8"
              />

              {/* Sweeping row of 12 amber-lit 2nd-story arches */}
              <g stroke="#837658" strokeWidth="1.2">
                <path
                  d="M42 250 L42 218 A15 15 0 0 1 72 218 L72 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M108 250 L108 212 A17 17 0 0 1 142 212 L142 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M180 250 L180 206 A19 19 0 0 1 218 206 L218 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M258 250 L258 202 A20 20 0 0 1 298 202 L298 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M338 250 L338 199 A20 20 0 0 1 378 199 L378 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M418 250 L418 198 A20 20 0 0 1 458 198 L458 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M500 250 L500 198 A20 20 0 0 1 540 198 L540 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M582 250 L582 200 A19 19 0 0 1 620 200 L620 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M662 250 L662 203 A18 18 0 0 1 698 203 L698 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M740 250 L740 207 A17 17 0 0 1 774 207 L774 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M816 250 L816 212 A16 16 0 0 1 848 212 L848 250 Z"
                  fill="url(#amberArchGlowD)"
                />
                <path
                  d="M890 250 L890 218 A15 15 0 0 1 920 218 L920 250 Z"
                  fill="url(#amberArchGlowD)"
                />
              </g>
            </svg>
          </div>

          {/* TIER 1 (GROUND): 4 Project Gates with Roman Legionary guards */}
          <div className="build-bottom-tier stone-masonry colosseum-curve-shade border-2 border-laurel-gold rounded-b-3xl overflow-hidden px-gutter-sm md:px-gutter-lg pt-gutter-md pb-0">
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
          <div className="build-plinth h-4 bg-stone-dark border-x-2 border-b-2 border-laurel-gold mx-4 rounded-b-chisel" />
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
            <div
              id="arena-tags"
              className="flex flex-wrap items-center gap-gutter-sm"
            >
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

        {/* COLOSSEUM 3D INTERACTIVE VIEWER */}
        <Colosseum3DViewer />
      </div>
    </section>
  );
}
