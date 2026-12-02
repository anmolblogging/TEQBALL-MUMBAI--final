"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1400;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

// Animates the numeric part of a stat string (e.g. "300+", "3×"), keeping any
// prefix/suffix. Years (4-digit values from 1900 on) are shown as-is, since
// counting up to a year reads oddly. Starts when the element scrolls into view.
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^([^\d]*)(\d[\d,]*)(.*)$/);
  const target = match ? parseInt(match[2].replace(/,/g, ""), 10) : 0;
  const animate = !!match && !(target >= 1900 && target <= 2100 && match[2].length === 4);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!animate || !match || !ref.current) return;
    const [, prefix, digits, suffix] = match;
    const useCommas = digits.includes(",");
    const el = ref.current;
    let raf = 0;
    const fmt = (n: number) => `${prefix}${useCommas ? n.toLocaleString("en-IN") : n}${suffix}`;

    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(Math.max((now - start) / DURATION, 0), 1);
        setDisplay(fmt(p < 1 ? Math.floor(easeOut(p) * target) : target));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setDisplay(fmt(0));
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
