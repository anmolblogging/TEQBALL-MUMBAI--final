"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_GROUPS } from "./nav";
import { Chevron, InstagramBrand, ArrowRight } from "./icons";
import { CLUB } from "@/data";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(href + "/");

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  // Lock page scroll on <html>, not <body>: html/body use overflow-x: clip, so hiding overflow on <body> would make it
  // the scroll container and the sticky header would scroll away, leaving a gap above the open menu.
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = open ? "hidden" : "";
    return () => { root.style.overflow = ""; };
  }, [open]);

  return (
    <header className="site-header">
      <div className="tricolor" aria-hidden><span className="s" /><span className="w" /><span className="g" /></div>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Teqball Mumbai home">
          <Image className="brand-crest" src="/images/crest.png" alt="" width={116} height={116} priority />
          <span className="brand-name">Teqball <span>Mumbai</span><small>Est. 2021 · India</small></span>
        </Link>

        <nav className="main-nav" aria-label="Main">
          {NAV_GROUPS.map((g) => {
            const active = g.links.some((l) => isActive(pathname, l.href));
            return (
              <div className="nav-item" key={g.label}>
                <button type="button" className={`nav-trigger${active ? " active" : ""}`} aria-haspopup="true">
                  {g.label}<Chevron />
                </button>
                <div className="nav-panel">
                  {g.links.map((l) => (
                    <Link key={l.href} href={l.href} className={isActive(pathname, l.href) ? "active" : ""}>
                      {l.label}{l.desc && <small>{l.desc}</small>}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="header-actions">
          <a className="icon-btn icon-btn--ig" href={CLUB.instagram} target="_blank" rel="noopener noreferrer" aria-label="Teqball Mumbai on Instagram"><InstagramBrand /></a>
          <Link className="btn btn--primary btn--sm" href="/join">Join the club</Link>
          <button
            type="button"
            className={`menu-toggle${open ? " open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`} aria-label="Mobile" aria-hidden={!open} inert={!open}>
        <div className="mobile-group">
          <Link href="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        </div>
        {NAV_GROUPS.map((g) => (
          <div className="mobile-group" key={g.label}>
            <h4>{g.label}</h4>
            {g.links.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(pathname, l.href) ? "active" : ""}>{l.label}</Link>
            ))}
          </div>
        ))}
        <Link className="btn btn--primary" href="/join">Join the club <ArrowRight /></Link>
      </nav>
    </header>
  );
}
