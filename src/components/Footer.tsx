import Link from "next/link";
import Image from "next/image";
import { CLUB, PARTNERS } from "@/data";
import { Instagram, Facebook, WhatsApp, Mail } from "./icons";

export function PartnerStrip() {
  return (
    <div className="partner-strip">
      <div className="container">
        <span className="label">Club partners</span>
        <div className="partner-logos">
          {PARTNERS.map((p) => (
            <Link href="/sponsors" className="partner-logo" key={p.name} aria-label={`${p.name}, ${p.role}`}>
              <span className="partner-logo-box">
                {p.logo
                  ? <Image src={p.logo} alt={p.name} fill sizes="(max-width: 960px) 45vw, 240px" />
                  : <b>{p.name}</b>}
              </span>
              <span className="partner-logo-role">{p.role}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link href="/" className="brand" aria-label="Teqball Mumbai home">
            <Image className="brand-crest" src="/images/crest.png" alt="" width={116} height={116} />
            <span className="brand-name" style={{ color: "#fff" }}>Teqball <span>Mumbai</span><small>Est. 2021 · India</small></span>
          </Link>
          <p>India&apos;s high-performance teqball club, building the pathway from the first touch to the international stage.</p>
          <div className="socials">
            <a className="icon-btn" href={CLUB.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
            <a className="icon-btn" href={CLUB.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a>
            <a className="icon-btn" href={CLUB.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsApp /></a>
            <a className="icon-btn" href={`mailto:${CLUB.email}`} aria-label="Email"><Mail /></a>
          </div>
        </div>
        <div className="footer-col">
          <h4>The Club</h4>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/founder">The Founder</Link></li>
            <li><Link href="/athletes">The Squad</Link></li>
            <li><Link href="/achievements">Achievements</Link></li>
            <li><Link href="/sponsors">Partners</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Get Involved</h4>
          <ul>
            <li><Link href="/train">Train With Us</Link></li>
            <li><Link href="/league">Mumbai Teq League</Link></li>
            <li><Link href="/events">Events &amp; Gallery</Link></li>
            <li><Link href="/what-is-teqball">What is Teqball</Link></li>
            <li><Link href="/join">Join the Movement</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>{CLUB.location}</li>
            <li><a href={`mailto:${CLUB.email}`}>{CLUB.email}</a></li>
            <li><a href={CLUB.phoneHref}>{CLUB.phone}</a></li>
            <li><a href={CLUB.whatsapp} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} Teqball Mumbai. All rights reserved.</span>
          <span>From Mumbai. For India. Built for the world.</span>
          <span className="footer-credit">Developed by <a href="https://kolacommunications.com" target="_blank" rel="noopener">Kola Communications</a></span>
        </div>
      </div>
    </footer>
  );
}
