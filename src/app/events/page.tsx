import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHead, Btn } from "@/components/ui";
import { Calendar, Pin } from "@/components/icons";
import { CLUB, RECORDS, resultKind } from "@/data";

export const metadata: Metadata = {
  title: "Events & Gallery",
  description: "Where to find Teqball Mumbai next, the championships and tours the club has competed in, and photos from the road.",
};

type PastEvent = { key: string; event: string; location: string; date: string; year: number; results: number; medals: number; type: string };

function pastEvents(): PastEvent[] {
  const map = new Map<string, PastEvent>();
  for (const r of RECORDS) {
    const key = `${r.year}|${r.event}|${r.location}`;
    const e = map.get(key) ?? { key, event: r.event, location: r.location, date: r.date, year: r.year, results: 0, medals: 0, type: r.type };
    e.results++;
    if (["gold", "silver", "bronze"].includes(resultKind(r.result))) e.medals++;
    map.set(key, e);
  }
  return [...map.values()].sort((a, b) => b.year - a.year);
}

export default function EventsPage() {
  const past = pastEvents();
  return (
    <>
      <PageHero crumb="Events & Gallery" title="Events & community" sub="Where to find Teqball Mumbai next, and where we've already been." />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Upcoming" title={<>What&apos;s <span className="accent">next</span></>} />
          <div className="notice">
            <div className="icon"><Calendar /></div>
            <div>
              <h4>New dates announced on Instagram first</h4>
              <p>Community sessions, club trial days and league match days are posted on @teqballmumbai. Want to host an event or bring a session to your venue? Get in touch.</p>
            </div>
            <Btn href={CLUB.instagram} arrow>Follow @teqballmumbai</Btn>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Where we've competed" title={<>Past <span className="accent">events</span></>} link="/achievements" linkLabel="Full results" />
          <div className="grid grid-3 reveal-group">
            {past.map((e) => (
              <article className={`result-card${e.medals ? " gold" : e.type === "international" ? " intl" : ""}`} key={e.key}>
                <div className="meta"><span>{e.date}</span><span>{e.type === "international" ? "International" : e.type === "ayg" ? "Asian Youth Games" : e.type === "trial" ? "Selection trial" : "National"}</span></div>
                <h4>{e.event}</h4>
                <div className="where" style={{ display: "flex", gap: 6, alignItems: "center" }}><Pin />{e.location}</div>
                <div className="who">{e.results} {e.results === 1 ? "result" : "results"}{e.medals ? ` · ${e.medals} ${e.medals === 1 ? "medal" : "medals"}` : ""}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Gallery" title={<>From the <span className="accent">road</span></>} link={CLUB.instagram} linkLabel="More on Instagram" />
          <div className="gallery reveal-group">
            <figure>
              <Image src="/images/nationals-nashik-2025.jpg" alt="Teqball Mumbai squad at the 6th Teqball Open National Championship" fill sizes="(max-width: 960px) 100vw, 720px" />
              <figcaption>The squad at the 6th Teqball Open National Championship, Nashik, June 2025.</figcaption>
            </figure>
            <figure>
              <Image src="/images/vinit-ronaldinho-2019-v2.jpg" alt="Vinit Jain with Ronaldinho" fill sizes="(max-width: 960px) 100vw, 480px" style={{ objectPosition: "center 20%" }} />
              <figcaption>Vinit Jain with Ronaldinho, Asian-Pacific Teqball Cup, China, 2019.</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
