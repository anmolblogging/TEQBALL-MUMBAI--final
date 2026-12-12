"use client";

import { useEffect, useRef } from "react";

// Wraps the home-page timeline (an <ol className="journey-track">). When it
// scrolls into view the red line runs across the track, each milestone lights
// up as the line reaches it, then a soft glint keeps travelling along the line.
// Without JS, or with reduced motion, it renders fully drawn and static.
export default function JourneyTrack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-armed");
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add("is-running");
      io.disconnect();
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="journey" ref={ref}>
      <span className="jt-runner" aria-hidden />
      {children}
    </div>
  );
}
