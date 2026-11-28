export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function showRomanToast(msg: string, duration = 3000): void {
  if (typeof document === "undefined") return;
  const existing = document.getElementById("roman-easter-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "roman-easter-toast";
  toast.textContent = msg;
  toast.style.cssText =
    "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:9999;background:#1c1018;color:#d4a84b;border:1.5px solid #d4a84b;padding:10px 20px;font-family:var(--font-cinzel),serif;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;box-shadow:0 8px 28px rgba(0,0,0,0.65);pointer-events:none;white-space:nowrap;";
  document.body.appendChild(toast);

  window.setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, duration);
}

export function spawnLaurelBurst(originEl: HTMLElement | null): void {
  if (prefersReducedMotion() || !originEl) return;
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < 10; i++) {
    const leaf = document.createElement("span");
    leaf.className = "laurel-particle";
    leaf.style.left = `${cx}px`;
    leaf.style.top = `${cy}px`;
    leaf.style.width = "10px";
    leaf.style.height = "6px";
    leaf.style.background = i % 2 === 0 ? "#d4a84b" : "#eb9949";
    leaf.style.borderRadius = "80% 0 80% 0";

    const angle = (Math.PI * 2 * i) / 10;
    const dist = 42 + Math.random() * 36;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 14;

    leaf.animate(
      [
        { transform: "translate(-50%, -50%) rotate(0deg) scale(1)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) rotate(${120 + i * 35}deg) scale(0.3)`,
          opacity: 0,
        },
      ],
      { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );

    document.body.appendChild(leaf);
    window.setTimeout(() => leaf.remove(), 700);
  }
}

export function spawnConfetti(originEl: HTMLElement | null): void {
  if (prefersReducedMotion() || !originEl) return;
  const rect = originEl.getBoundingClientRect();
  const colors = ["#d4a84b", "#eb9949", "#4a1a3a", "#d8c8a6"];

  for (let i = 0; i < 18; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-particle";
    piece.style.left = `${rect.left + rect.width / 2}px`;
    piece.style.top = `${rect.top}px`;
    piece.style.width = "7px";
    piece.style.height = "7px";
    piece.style.background = colors[i % colors.length];

    const tx = (Math.random() - 0.5) * 180;
    const ty = -50 - Math.random() * 90;

    piece.animate(
      [
        { transform: "translate(-50%, 0) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${tx}px), ${ty}px) rotate(${Math.random() * 360}deg)`,
          opacity: 0,
        },
      ],
      { duration: 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );

    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 950);
  }
}

export function spawnLaurelRain(): void {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < 24; i++) {
    window.setTimeout(() => {
      const leaf = document.createElement("div");
      leaf.setAttribute("aria-hidden", "true");
      leaf.innerHTML =
        '<svg width="18" height="10" viewBox="0 0 18 10"><path d="M1 5 Q9 0 17 5 Q9 10 1 5 Z" fill="#d4a84b" stroke="#1c1018" stroke-width="0.8"/></svg>';
      leaf.style.cssText = `position:fixed;top:-20px;left:${Math.random() * 94 + 3}vw;z-index:9998;pointer-events:none;transition:transform 2.2s cubic-bezier(0.22,1,0.36,1),opacity 2.2s ease;`;
      document.body.appendChild(leaf);

      requestAnimationFrame(() => {
        leaf.style.transform = `translateY(${window.innerHeight + 60}px) rotate(${Math.random() * 540 - 270}deg)`;
        leaf.style.opacity = "0";
      });

      window.setTimeout(() => leaf.remove(), 2300);
    }, i * 55);
  }
}
