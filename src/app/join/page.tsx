import type { Metadata } from "next";
import { PageHero, SectionHead } from "@/components/ui";
import { ArrowRight, Ball, Bolt, Handshake, Building, Mic, Trophy, Mail, Phone, WhatsApp, Instagram, Pin } from "@/components/icons";
import { CLUB } from "@/data";

export const metadata: Metadata = {
  title: "Join the Movement",
  description: "Play, train, represent, partner, host an event or get in touch with Teqball Mumbai.",
};

const CARDS: (Card & { icon: React.ReactNode; h: string; p: string; cta: string })[] = [
  { icon: <Ball />, h: "I want to play", p: "Join a beginner or community session. No experience needed.", cta: "Start playing", form: "train" },
  { icon: <Bolt />, h: "I want to train", p: "Apply to the development or elite programme.", cta: "Apply to train", form: "train" },
  { icon: <Handshake />, h: "I want to partner", p: "Explore sponsorship and brand collaboration.", cta: "Become a partner", form: "partner" },
  { icon: <Building />, h: "I want to host an event", p: "Bring Teqball Mumbai to your venue or organisation.", cta: "Host an event", subject: "Event hosting enquiry" },
  { icon: <Trophy />, h: "I want to play the league", p: "Register for the next season of the Mumbai Teq League.", cta: "Register for the league", form: "league" },
  { icon: <Mic />, h: "I am media", p: "Press, interviews and coverage enquiries.", cta: "Media enquiry", subject: "Media enquiry" },
];

type Card = { form?: keyof typeof CLUB.forms; subject?: string };
function cardLink(c: Card) {
  if (c.form) return { href: CLUB.forms[c.form], target: "_blank", rel: "noopener noreferrer" };
  return { href: `mailto:${CLUB.email}?subject=${encodeURIComponent(c.subject ?? "Enquiry")}` };
}

export default function JoinPage() {
  return (
    <>
      <PageHero crumb="Join the Movement" title="Join the movement" sub="However you want in, there's a path for you. Pick one and we'll get back to you." />
      <section className="section section--alt">
        <div className="container">
          <div className="grid grid-3 reveal-group">
            {CARDS.map((c) => (
              <a key={c.h} className="card card--hover card-link" {...cardLink(c)}>
                <div className="icon">{c.icon}</div>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
                <span className="link-arrow">{c.cta}<ArrowRight /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Contact" title={<>Talk to the <span className="accent">club</span></>} lede="Prefer to speak to someone directly? Reach the club by email, phone or WhatsApp, or send us a message on Instagram." />
          </div>
          <ul className="contact-list">
            <li><a href={`mailto:${CLUB.email}`}><span className="ic"><Mail /></span><span><small>Email</small><b>{CLUB.email}</b></span></a></li>
            <li><a href={CLUB.phoneHref}><span className="ic"><Phone /></span><span><small>Phone</small><b>{CLUB.phone}</b></span></a></li>
            <li><a href={CLUB.whatsapp} target="_blank" rel="noopener noreferrer"><span className="ic"><WhatsApp /></span><span><small>WhatsApp</small><b>Message the club</b></span></a></li>
            <li><a href={CLUB.instagram} target="_blank" rel="noopener noreferrer"><span className="ic"><Instagram /></span><span><small>Instagram</small><b>@teqballmumbai</b></span></a></li>
            <li><div><span className="ic"><Pin /></span><span><small>Based in</small><b>{CLUB.location}</b></span></div></li>
          </ul>
        </div>
      </section>
    </>
  );
}
