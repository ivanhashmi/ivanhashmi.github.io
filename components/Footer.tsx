"use client";

import { prefersReducedMotion } from "@/lib/romanEffects";

export function Footer() {
  const summonChariot = () => {
    if (prefersReducedMotion()) return;
    const chariot = document.createElement("div");
    chariot.className = "chariot-runner";
    chariot.setAttribute("aria-hidden", "true");
    chariot.innerHTML =
      '<svg width="140" height="64" viewBox="0 0 140 64"><rect x="12" y="22" width="44" height="22" fill="#4a1a3a" stroke="#d4a84b" stroke-width="2"/><path d="M56 22 L70 36 L56 44 Z" fill="#d4a84b"/><circle cx="34" cy="48" r="11" fill="none" stroke="#d4a84b" stroke-width="3"/><circle cx="34" cy="48" r="3" fill="#d8c8a6"/><line x1="68" y1="34" x2="112" y2="30" stroke="#d4a84b" stroke-width="2"/><path d="M96 34 C102 18 118 16 128 24 L132 34 L122 36 L116 48 L110 48 L112 36 L96 38 L92 48 L86 48 Z" fill="#d8c8a6" stroke="#1c1018" stroke-width="1.5"/></svg>';
    document.body.appendChild(chariot);
    window.setTimeout(() => chariot.remove(), 2500);
  };

  return (
    <footer className="border-t border-laurel-gold py-gutter-lg md:py-gutter-xl px-gutter-md md:px-gutter-lg text-center">
      <button
        id="chariot-trigger"
        type="button"
        onClick={summonChariot}
        title="Click to summon a chariot"
        className="playful-btn font-body text-body-md italic text-muted hover:text-laurel-gold cursor-pointer bg-transparent border-0"
      >
        All roads lead here.
      </button>
    </footer>
  );
}
