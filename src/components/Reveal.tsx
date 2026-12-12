"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = "main .section-head, main .reveal-group > *, main .split > *, main .feature-photo, main .cta-band";

// Adds `.in` to blocks as they scroll into view so CSS can fade them up.
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    const vh = window.innerHeight;
    els.forEach((el) => {
      // Anything already on screen at load stays visible: no flash.
      if (el.getBoundingClientRect().top < vh * 0.9) { el.classList.add("reveal", "in"); return; }
      el.classList.add("reveal");
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => { if (!el.classList.contains("in")) io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
