import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand, Btn, PlayerCard } from "@/components/ui";
import { getPerson, type Person } from "@/data";

export const metadata: Metadata = {
  title: "Asian Youth Games 2025",
  description: "Teqball's debut at the Asian Youth Games, Bahrain 2025: Teqball Mumbai's Atharva Sakpal represented India, with founder Vinit Jain as Team India coach.",
};

export default function AygPage() {
  const people = ["atharvasakpal", "vinitjain-coach"].map(getPerson).filter(Boolean) as Person[];
  return (
    <>
      <PageHero crumb="Asian Youth Games" title="From our club to the Asian stage" sub="Teqball's debut at a major Asian multi-sport games, and Teqball Mumbai's place in that story." />

      <section className="section">
        <div className="container">
          <div className="keyfacts reveal-group">
            <div><div className="k">Event</div><div className="v">Asian Youth Games</div><div className="s">Teqball&apos;s first appearance at the Games</div></div>
            <div><div className="k">Venue</div><div className="v">Bahrain</div><div className="s">Exhibition World Bahrain, Sakhir</div></div>
            <div><div className="k">Dates</div><div className="v">20–23 Oct 2025</div><div className="s">Men&apos;s Singles</div></div>
            <div><div className="k">Result</div><div className="v">9th</div><div className="s">Atharva Sakpal, India</div></div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">The story</div>
            <h2>India&apos;s first teqball <span className="accent">representative</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>When teqball joined the programme of the Asian Youth Games for the first time in October 2025, the athlete in India&apos;s colours came from Teqball Mumbai.</p>
            <p className="lede">Atharva Sakpal, the 2025 National Youth Men&apos;s Singles champion, competed in Men&apos;s Singles and finished ninth. Club founder Vinit Jain travelled as Team India coach.</p>
          </div>
          <div>
            <div className="eyebrow">Team India from Teqball Mumbai</div>
            <div className="player-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {people.map((p) => <PlayerCard key={p.id} p={p} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="The road to Bahrain" title={<>How Atharva got <span className="accent">there</span></>} />
          <div className="timeline" style={{ maxWidth: 860 }}>
            <div className="tl"><div className="tl-year">2025</div><div className="tl-body">Wins <b>Gold in Men&apos;s Singles</b> at the National Championship – Youth, Nashik, and <b>Silver in Mixed Doubles</b> with Kavya Jogi.</div></div>
            <div className="tl"><div className="tl-year">Oct 2025</div><div className="tl-body">Represents <b>India at the Asian Youth Games</b> in Bahrain, finishing <b>9th in Men&apos;s Singles</b>.</div></div>
          </div>
        </div>
      </section>

      <CtaBand title="The next Atharva starts here" text="Our youth pathway takes young athletes from community sessions to national titles.">
        <Btn href="/road-to-the-world" arrow>See the pathway</Btn>
        <Btn href="/train" variant="ghost">Train with us</Btn>
      </CtaBand>
    </>
  );
}
