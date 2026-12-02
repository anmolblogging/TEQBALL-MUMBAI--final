import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand, Btn } from "@/components/ui";
import { PARTNERS, CLUB } from "@/data";

export const metadata: Metadata = {
  title: "Partners",
  description: "The partners behind Teqball Mumbai, and partnership opportunities with India's high-performance teqball club.",
};

const OPPORTUNITIES = [
  "Athlete partnerships", "Jersey branding", "National championships", "Mumbai Teq League",
  "Digital content", "Event branding", "Grassroots programmes",
];

export default function SponsorsPage() {
  return (
    <>
      <PageHero crumb="Partners" title="Our partners" sub="Built with the support of those who believe in the journey." />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Club partners" title={<>The team <span className="accent">behind the team</span></>} />
          <div className="grid partner-grid reveal-group">
            {PARTNERS.map((p) => (
              <div className="partner-tile" key={p.name}>
                <span className="role">{p.role}</span>
                <h3>{p.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Partner with us</div>
            <h2>Grow with Indian <span className="accent">teqball</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>Put your brand alongside national champions, India&apos;s first Asian Youth Games teqball athlete, and a city league with 300+ athletes.</p>
            <div className="btn-row"><Btn href={`mailto:${CLUB.email}?subject=${encodeURIComponent("Partnership enquiry")}`} variant="light" arrow>Start a conversation</Btn></div>
          </div>
          <ul className="checklist">{OPPORTUNITIES.map((o) => <li key={o}><b>{o}</b></li>)}</ul>
        </div>
      </section>

      <CtaBand title="Build the future of Indian teqball with us">
        <Btn href="/join" arrow>Get in touch</Btn>
      </CtaBand>
    </>
  );
}
