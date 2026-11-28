"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, showRomanToast } from "@/lib/romanEffects";

const HERO_HEADLINE = "ROME WASN'T BUILT IN A DAY AND NEITHER WAS THIS RESUME";

const WORD_TOKENS = HERO_HEADLINE.split(/\s+/).reduce<
  { word: string; start: number }[]
>((acc, word) => {
  const prev = acc[acc.length - 1];
  const start = prev ? prev.start + prev.word.length : 0;
  acc.push({ word, start });
  return acc;
}, []);

const TOTAL_CHARS = WORD_TOKENS.reduce((sum, w) => sum + w.word.length, 0);

type TorchMode = 0 | 1 | 2;

const TORCH_PALETTES: Record<
  TorchMode,
  { outer: string; inner: string; aura: string; opacity: number; auraOpacity: number }
> = {
  0: { outer: "#d98a3c", inner: "#ffefd6", aura: "#eb9949", opacity: 1, auraOpacity: 0.5 },
  1: { outer: "#9b327a", inner: "#f5c2ff", aura: "#9b327a", opacity: 1, auraOpacity: 0.55 },
  2: { outer: "#d98a3c", inner: "#ffefd6", aura: "#eb9949", opacity: 0, auraOpacity: 0 },
};

function HeroTorch({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<TorchMode>(0);
  const palette = TORCH_PALETTES[mode];

  const handleToggle = () => {
    const next = ((mode + 1) % 3) as TorchMode;
    setMode(next);
    if (next === 1) {
      showRomanToast("IMPERIAL GREEK FIRE IGNITED", 2000);
    }
  };

  return (
    <svg
      viewBox={compact ? "0 0 48 64" : "0 0 48 110"}
      onClick={handleToggle}
      role="button"
      tabIndex={0}
      aria-label="Toggle torch flame"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggle();
        }
      }}
      className={`${compact ? "w-7 h-9" : "w-12 h-28"} overflow-visible cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-laurel-gold`}
    >
      <circle
        cx="24"
        cy={compact ? 18 : 24}
        r={compact ? 16 : 22}
        fill={palette.aura}
        className="torch-glow-aura"
        style={{ opacity: palette.auraOpacity }}
      />
      <path
        d={
          compact
            ? "M24 2 C29 11 32 18 29 25 C27 29 21 29 19 25 C16 18 19 11 24 2 Z"
            : "M24 4 C31 15 35 24 31 34 C28 40 20 40 17 34 C13 24 17 15 24 4 Z"
        }
        fill={palette.outer}
        className="torch-flame-outer"
        style={{ opacity: palette.opacity }}
      />
      <path
        d={
          compact
            ? "M24 8 C27 14 28 19 26 24 C25 26 23 26 22 24 C20 19 21 14 24 8 Z"
            : "M24 12 C28 20 30 26 27 33 C25 36 23 36 21 33 C18 26 20 20 24 12 Z"
        }
        fill={palette.inner}
        className="torch-flame-inner"
        style={{ opacity: palette.opacity }}
      />
      <rect
        x={compact ? 18 : 16}
        y={compact ? 28 : 38}
        width={compact ? 12 : 16}
        height={compact ? 5 : 8}
        fill="#d4a84b"
        stroke="#1c1018"
        strokeWidth="1.5"
      />
      <polygon
        points={compact ? "20,33 28,33 25,60 23,60" : "18,46 30,46 26,102 22,102"}
        fill="#977117"
        stroke="#1c1018"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [impactShake, setImpactShake] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const delay = Math.min(TOTAL_CHARS * 22 + 450, 1800);
    const timer = window.setTimeout(() => {
      setImpactShake(true);
      const stage = stageRef.current;
      if (!stage) return;

      for (let d = 0; d < 6; d++) {
        const puff = document.createElement("span");
        puff.className = "dust-puff";
        puff.style.left = `${15 + d * 14}%`;
        puff.style.top = "58%";
        stage.appendChild(puff);
        window.setTimeout(() => puff.remove(), 500);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero-section"
      className="hero-sky relative overflow-hidden border-b border-laurel-gold"
    >
      {/* Parallax Clouds & Flying Birds */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="cloud-drift-slow absolute top-4 md:top-6 left-2 md:left-4 w-44 md:w-72 opacity-20"
          viewBox="0 0 240 60"
        >
          <path
            d="M20 48 H210 C222 48 228 38 220 30 C215 24 202 25 196 27 C190 12 168 6 150 14 C138 4 110 6 100 20 C84 14 64 20 58 32 C42 28 24 34 20 48 Z"
            fill="#d8c8a6"
          />
        </svg>
        <svg
          className="cloud-drift-fast absolute top-12 md:top-16 right-2 md:right-8 w-48 md:w-80 opacity-15"
          viewBox="0 0 260 64"
        >
          <path
            d="M16 52 H236 C248 52 252 40 240 34 C232 28 218 30 212 32 C204 14 176 8 156 18 C142 6 112 10 100 24 C82 18 60 24 52 36 C34 32 18 38 16 52 Z"
            fill="#d98a3c"
          />
        </svg>
        <svg
          className="bird-glide absolute top-8 md:top-12 left-0 w-8 md:w-10 h-5 md:h-6"
          viewBox="0 0 40 20"
        >
          <path
            d="M2 12 Q10 2 20 10 Q30 2 38 12"
            fill="none"
            stroke="#d8c8a6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <svg
          className="bird-glide-delayed hidden md:block absolute top-24 left-0 w-8 h-5"
          viewBox="0 0 40 20"
        >
          <path
            d="M2 12 Q10 2 20 10 Q30 2 38 12"
            fill="none"
            stroke="#d4a84b"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div
        ref={stageRef}
        id="hero-stage"
        className={`relative max-w-5xl mx-auto px-gutter-md md:px-gutter-lg pt-gutter-xl pb-gutter-xl md:pt-section md:pb-section flex flex-col md:flex-row md:items-center gap-gutter-sm md:gap-gutter-lg ${
          impactShake ? "hero-impact-shake" : ""
        }`}
      >
        {/* Mobile compact flanking torches */}
        <div className="flex md:hidden items-center justify-between mb-gutter-xs">
          <HeroTorch compact />
          <HeroTorch compact />
        </div>

        {/* Desktop Left Torch */}
        <div className="hidden md:flex flex-col items-center shrink-0 w-14">
          <HeroTorch />
        </div>

        {/* Hero Copy & Resume CTA */}
        <div className="flex-1 min-w-0 relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg">
          <div className="flex-1 min-w-0">
            <h1
              id="hero-headline"
              className="font-display text-display-xl-mobile md:text-display-xl text-travertine-stone uppercase hero-relief text-balance mb-gutter-md md:mb-gutter-lg"
            >
              {WORD_TOKENS.map(({ word, start }, wIdx) => (
                <span key={`${word}-${start}`}>
                  <span className="inline-block whitespace-nowrap">
                    {word.split("").map((char, cIdx) => (
                      <span
                        key={`${start}-${cIdx}`}
                        className="chisel-letter"
                        style={{
                          animationDelay: `${(start + cIdx) * 0.022 + 0.35}s`,
                        }}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                  {wIdx < WORD_TOKENS.length - 1 ? " " : null}
                </span>
              ))}
            </h1>

            <p className="font-body text-body-md md:text-body-lg italic text-muted max-w-prose text-pretty">
              Electrical Engineering student building full-stack &amp; AI-powered
              web applications and bridging software with ESP8266 IoT hardware.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-col items-stretch gap-gutter-sm shrink-0">
            <a
              href="/Ivan_Ahmad_Hashmi_Resume.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="playful-btn inline-flex items-center justify-center gap-gutter-sm font-label text-label-md text-wine-black bg-laurel-gold border-2 border-laurel-gold rounded-chisel px-gutter-lg py-gutter-sm uppercase hover:bg-torch-glow hover:border-torch-glow whitespace-nowrap"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current shrink-0"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm4 18H6V4h7v5h5v11Z" />
              </svg>
              <span>View Resume</span>
            </a>
            <a
              href="/Ivan_Ahmad_Hashmi_Resume.pdf"
              download="Ivan_Ahmad_Hashmi_Resume.pdf"
              className="playful-btn inline-flex items-center justify-center gap-gutter-sm font-label text-label-md text-laurel-gold bg-wine-black/80 border border-laurel-gold rounded-chisel px-gutter-lg py-gutter-sm uppercase hover:bg-imperial-purple whitespace-nowrap"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current shrink-0"
                aria-hidden="true"
              >
                <path d="M12 16l-5-5h3V4h4v7h3l-5 5Zm-7 4v-2h14v2H5Z" />
              </svg>
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Desktop Right Torch */}
        <div className="hidden md:flex flex-col items-center shrink-0 w-14">
          <HeroTorch />
        </div>
      </div>
    </section>
  );
}
