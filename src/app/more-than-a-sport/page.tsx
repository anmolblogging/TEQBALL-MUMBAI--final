import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand, Btn } from "@/components/ui";
import { Ball, Target, Bolt, Users } from "@/components/icons";

export const metadata: Metadata = {
  title: "More Than a Sport",
  description: "Teqball sharpens the touch, control and decision-making footballers depend on, which is why it keeps crossing paths with professional football.",
};

const SKILLS = [
  { icon: <Ball />, t: "First touch", d: "Every point demands a clean, controlled first contact with a ball that arrives off a curved surface." },
  { icon: <Target />, t: "Precision", d: "Placing the ball on a 3 × 1.7 m table, over a net, with any part of the body except the hands." },
  { icon: <Bolt />, t: "Decision-making", d: "Three touches at most, never the same body part twice in a row: players think fast and under pressure." },
  { icon: <Users />, t: "Coordination", d: "Balance, agility and body control on both sides, and partner coordination in doubles." },
];

export default function FootballPage() {
  return (
    <>
      <PageHero crumb="More Than a Sport" title="More than a sport" sub="Teqball sharpens the touch, control and decision-making that footballers depend on, which is why it keeps crossing paths with professional football." />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Teqball & football" title={<>Built on <span className="accent">football</span> skills</>} lede="The sport was invented by a former footballer, launched by Ronaldinho, and is used by players and coaches as a technical training tool." />
          <div className="grid grid-4 reveal-group">
            {SKILLS.map((s) => <div className="card" key={s.t}><div className="icon">{s.icon}</div><h3>{s.t}</h3><p>{s.d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHead eyebrow="Our football ecosystem" title={<>Crossing paths with <span className="accent">pro football</span></>} lede="Teqball Mumbai's ecosystem connects with the city's football community through partners including Mumbai City FC and All Stars FC." />
          <div className="grid grid-2 reveal-group">
            <div className="card"><div className="eyebrow">Football partner</div><h3 style={{ fontSize: 40 }}>Mumbai City FC</h3><p>One of the clubs in the Teqball Mumbai partner ecosystem.</p></div>
            <div className="card"><div className="eyebrow">Football partner</div><h3 style={{ fontSize: 40 }}>All Stars FC</h3><p>One of the clubs in the Teqball Mumbai partner ecosystem.</p></div>
          </div>
        </div>
      </section>

      <CtaBand title="Bring teqball to your football club" text="Sessions for academies, teams and coaches looking to sharpen technique off the pitch.">
        <Btn href="/join" arrow>Enquire</Btn>
        <Btn href="/what-is-teqball" variant="ghost">What is teqball?</Btn>
      </CtaBand>
    </>
  );
}
