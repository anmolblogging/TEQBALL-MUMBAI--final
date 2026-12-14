import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHead, CtaBand, Btn } from "@/components/ui";
import { ArrowRight } from "@/components/icons";
import { PARTNERS, PARTNERED_WITH, BRANDS, CLUB } from "@/data";

export const metadata: Metadata = {
  title: "Partners",
  description: "The partners and brands behind Teqball Mumbai and the Mumbai Teq League, and how to partner with India's high-performance teqball club.",
};

const OPPORTUNITIES = [
  "Athlete partnerships", "Jersey branding", "National championships", "Mumbai Teq League",
  "Digital content", "Event branding", "Grassroots programmes",
];

export default function SponsorsPage() {
  return (
    <>
      <PageHero crumb="Partners" title="Our partners" sub="Our partners help support the athletes, programmes and community that make Teqball Mumbai possible. We value the organisations that contribute to the development and visibility of the sport." />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Official & programme partners" title={<>The team <span className="accent">behind the team</span></>} />
          <div className="grid grid-2 reveal-group">
            {PARTNERS.map((p) => (
              <div className="partner-tile" key={p.name}>
                <div className="partner-tile-top">
                  <span className="role">{p.role}</span>
                  <a className="partner-tile-logo" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} website`}>
                    <Image src={p.logo} alt={p.name} fill sizes="200px" />
                  </a>
                </div>
                <div>
                  <h3>
                    <a className="partner-site" href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.name}<ArrowRight />
                    </a>
                  </h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Partnered with</div>
            <h2>Clubs, schools and <span className="accent">governing bodies</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>The organisations we have worked alongside to grow teqball in Mumbai and across India.</p>
          </div>
          <dl className="facts facts--wide">
            {PARTNERED_WITH.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.desc}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Brand universe" title={<>Brands we have <span className="accent">worked with</span></>} lede="Brands that have partnered with Teqball Mumbai and the Mumbai Teq League across its seasons." />
          <div className="brand-wall reveal-group">
            {BRANDS.map((b) => (
              <div className="brand-tile" key={b.name}>
                <Image src={b.logo} alt={b.name} width={240} height={120} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split partner-pitch">
          <div>
            <div className="eyebrow">Partner with us</div>
            <h2>Grow with Indian <span className="accent">teqball</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>Put your brand alongside national champions, India&apos;s first Asian Youth Games teqball athlete, and a city league with 300+ athletes.</p>
            <div className="btn-row"><Btn href={CLUB.forms.partner} variant="light" arrow>Partner with us</Btn></div>
          </div>
          <ul className="checklist">{OPPORTUNITIES.map((o) => <li key={o}><b>{o}</b></li>)}</ul>
        </div>
      </section>

      <CtaBand title="Build the future of Indian teqball with us">
        <Btn href={CLUB.forms.partner} arrow>Fill the partner form</Btn>
        <Btn href="/join" variant="ghost">Other ways to get in touch</Btn>
      </CtaBand>
    </>
  );
}
