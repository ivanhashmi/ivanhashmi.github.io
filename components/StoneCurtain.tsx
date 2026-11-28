"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/romanEffects";

export function StoneCurtain() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const delay = prefersReducedMotion() ? 50 : 1150;
    const timer = window.setTimeout(() => setVisible(false), delay);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div id="stone-curtain" className="stone-curtain" aria-hidden="true">
      <div className="stone-door-left flex items-center justify-end pr-gutter-lg">
        <span className="font-display text-headline-lg text-laurel-gold uppercase opacity-50">
          S P
        </span>
      </div>
      <div className="stone-door-right flex items-center justify-start pl-gutter-lg">
        <span className="font-display text-headline-lg text-laurel-gold uppercase opacity-50">
          Q R
        </span>
      </div>
    </div>
  );
}
