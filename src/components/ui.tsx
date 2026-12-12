import Link from "next/link";
import Image from "next/image";
import { CountUp } from "./CountUp";
import { ArrowRight } from "./icons";
import { medalCount, resultKind, resultLabel, splitName, type Person } from "@/data";

export function PageHero({
  title, sub, crumb, image, imageAlt, children,
}: {
  title: React.ReactNode; sub?: string; crumb?: string; image?: string; imageAlt?: string; children?: React.ReactNode;
}) {
  return (
    <section className={`page-hero${image ? " page-hero--image" : ""}`}>
      {image ? (
        <div className="page-hero-bg"><Image src={image} alt={imageAlt ?? ""} fill priority sizes="100vw" /></div>
      ) : (
        <Image className="page-hero-crest" src="/images/crest.png" alt="" width={420} height={420} aria-hidden />
      )}
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden>/</span><span>{crumb ?? title}</span>
        </nav>
        <h1>{title}</h1>
        {sub && <p className="sub">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow, title, lede, link, linkLabel, light,
}: {
  eyebrow?: string; title: React.ReactNode; lede?: React.ReactNode; link?: string; linkLabel?: string; light?: boolean;
}) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {lede && <p className="lede">{lede}</p>}
      </div>
      {link && <ArrowLink href={link} light={light}>{linkLabel ?? "View all"}</ArrowLink>}
    </div>
  );
}

export function ArrowLink({ href, children, light }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link href={href} className={`link-arrow${light ? " link-arrow--light" : ""}`}>{children}<ArrowRight /></Link>;
}

export function Btn({ href, children, variant = "primary", arrow }: { href: string; children: React.ReactNode; variant?: "primary" | "light" | "ghost" | "outline"; arrow?: boolean }) {
  const cls = `btn btn--${variant}`;
  const inner = <>{children}{arrow && <ArrowRight />}</>;
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const ext = href.startsWith("http");
    return <a className={cls} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>;
  }
  return <Link className={cls} href={href}>{inner}</Link>;
}

export function StatBar({ stats }: { stats: { n: string; l: string }[] }) {
  return (
    <div className="stat-bar">
      <div className="container">
        <div className="stat-bar-inner">
          {stats.map((s) => (
            <div className="stat" key={s.l}><div className="n"><CountUp value={s.n} /></div><div className="l">{s.l}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
}

const CTA_LINKS = [
  { href: "/train", t: "Train with us", d: "Five programmes, beginner to elite" },
  { href: "/league", t: "Play the Mumbai Teq League", d: "Register for the next season" },
  { href: "/sponsors", t: "Partner with the club", d: "Athletes, league and events" },
];

export function CtaBand({ title, text, children }: { title: React.ReactNode; text?: string; children: React.ReactNode }) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-band">
          <Image className="cta-bg" src="/images/nationals-nashik-2025.jpg" alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" aria-hidden />
          <div className="cta-main">
            <div className="eyebrow">Join the movement</div>
            <h2>{title}</h2>
            {text && <p>{text}</p>}
            <div className="btn-row">{children}</div>
          </div>
          <ul className="cta-links">
            {CTA_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}><span><b>{l.t}</b><small>{l.d}</small></span><ArrowRight /></Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ResultBadge({ result }: { result: string }) {
  return <span className={`result-badge ${resultKind(result)}`}>{resultLabel(result)}</span>;
}

export function PlayerCard({ p }: { p: Person }) {
  const { first, last } = splitName(p.name);
  const m = medalCount(p.name);
  const isChamp = p.categories.includes("national-champions");
  const isIntl = p.categories.includes("international");
  return (
    <Link href={`/athletes/${p.id}`} className="player-card">
      <div className="player-visual">
        <Image className="crest-wm" src="/images/crest.png" alt="" width={240} height={240} aria-hidden />
        <div className="flag">
          {isChamp && <span className="pill pill--gold">National champion</span>}
          {!isChamp && isIntl && <span className="pill">International</span>}
        </div>
        <span className="mono" aria-hidden>{p.initials}</span>
        {(m.gold + m.silver + m.bronze) > 0 && (
          <div className="player-medals" aria-label="National medals">
            {m.gold > 0 && <span className="medal-dot g"><i />{m.gold}</span>}
            {m.silver > 0 && <span className="medal-dot s"><i />{m.silver}</span>}
            {m.bronze > 0 && <span className="medal-dot b"><i />{m.bronze}</span>}
          </div>
        )}
      </div>
      <div className="player-info">
        <span className="first">{first}</span>
        <span className="last">{last}</span>
        <div className="role">{p.tag.replace(" · Teqball Mumbai", "")}</div>
      </div>
    </Link>
  );
}
