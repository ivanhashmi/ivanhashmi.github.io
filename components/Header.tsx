"use client";

import { useRef } from "react";

interface HeaderProps {
  onTriggerTriumph: () => void;
}

const NAV_ITEMS = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Header({ onTriggerTriumph }: HeaderProps) {
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 550);

    if (tapCountRef.current >= 3) {
      e.preventDefault();
      tapCountRef.current = 0;
      onTriggerTriumph();
    }
  };

  return (
    <header className="w-full border-b border-laurel-gold bg-wine-black relative z-20">
      <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm md:gap-gutter-md">
        <a
          href="#"
          onClick={handleBrandClick}
          className="font-display text-title-md md:text-title-lg text-laurel-gold uppercase tracking-widest nav-scroll-link"
        >
          Ivan Hashmi
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-gutter-md md:gap-gutter-xl"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-scroll-link font-label text-label-sm md:text-label-lg text-travertine-stone hover:text-laurel-gold uppercase transition-colors duration-torch-glow"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
