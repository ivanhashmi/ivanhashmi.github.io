"use client";

import { useState } from "react";
import { LATIN_MOTTOES, LATIN_TRANSLATIONS } from "@/data/portfolio";
import { showRomanToast } from "@/lib/romanEffects";

export function LatinMarquee() {
  const [index, setIndex] = useState(0);

  const handleClick = () => {
    showRomanToast(LATIN_TRANSLATIONS[index], 3000);
    setIndex((prev) => (prev + 1) % LATIN_TRANSLATIONS.length);
  };

  return (
    <div
      className="border-b border-laurel-gold bg-imperial-purple py-gutter-sm overflow-hidden cursor-pointer"
      aria-label="Latin mottoes"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      title="Click to translate Latin mottoes"
    >
      <div className="marquee-track">
        <span className="font-label text-label-lg text-laurel-gold uppercase tracking-widest px-gutter-xl">
          {LATIN_MOTTOES}
        </span>
        <span
          className="font-label text-label-lg text-laurel-gold uppercase tracking-widest px-gutter-xl"
          aria-hidden="true"
        >
          {LATIN_MOTTOES}
        </span>
      </div>
    </div>
  );
}
