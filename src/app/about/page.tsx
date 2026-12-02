import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHead, CtaBand, Btn } from "@/components/ui";
import { Target, Flag, Users, Globe, School, Trophy } from "@/components/icons";

export const metadata: Metadata = {
  title: "About the Club",
  description: "Teqball Mumbai was founded by Vinit Jain in 2021. Our mission, our vision for Indian teqball, and the journey so far.",
};

const MISSION = [
  { icon: <Target />, t: "Develop athletes", d: "Capable of competing at international standards, from grassroots to elite level." },
  { icon: <Flag />, t: "Create opportunities", d: "Competitive pathways through district, national and international competitions." },
  { icon: <Users />, t: "Build an ecosystem", d: "Club, league, sponsors and community working as one, sustainably." },
  { icon: <Globe />, t: "Represent India", d: "Putting Indian athletes on Asian and world stages." },
  { icon: <School />, t: "Grow the grassroots", d: "Bringing teqball to schools, colleges and new communities." },
  { icon: <Trophy />, t: "Develop professionals", d: "Coaches, referees and support teams for the sport's growth in India." },
];

const VISION = [
  "Build India into a global teqball powerhouse",
  "A strong grassroots talent pipeline",
  "World-class Indian athletes",
  "Greater Indian presence in international competition",
  "Teqball hubs across major Indian cities",
  "Sustainable opportunities for teqball athletes",
  "The game grown across schools, colleges and communities",
  "A self-sustaining ecosystem for future generations",
];

const JOURNEY = [
  ["2019", <>Vinit Jain wins <b>Gold in Men&apos;s Singles</b> at the 1st Teqball National Championship, then becomes the <b>first Indian to win an international teqball match</b> at the 1st Asian-Pacific Teqball Cup, China.</>],
  ["2021", <>Vinit Jain <b>founds Teqball Mumbai</b> and wins Gold in Men&apos;s Doubles at the 1st Teqball Beach National Championship.</>],
  ["2022", <>Gold at the <b>Senior National Championship, Erode</b>, and the club&apos;s international debut at the World Series (Paris, Poland) and World Championship (Germany).</>],
  ["2023", <>The club&apos;s busiest international year: <b>Dubai, Spain, Thailand and Vietnam</b>, alongside four national titles in Nashik.</>],
  ["2024", <>Vinit Jain wins <b>Gold at the National Championship, Mumbai</b>, and the squad competes at the World Championship, Vietnam.</>],
  ["2025", <>Atharva Sakpal wins <b>National Youth Gold</b> and represents India at the <b>Asian Youth Games, Bahrain</b>, with Vinit Jain as Team India coach.</>],
  ["2026", <>Mumbai Teq League <b>Season 7</b> concludes with 48 players, and Vinit Jain tops the Men&apos;s Singles <b>Asian Games Selection Trials</b> in Nashik.</>],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About" title="About the club" sub="What Teqball Mumbai is, why it exists, and where it's going." image="/images/nationals-nashik-2025.jpg" imageAlt="The Teqball Mumbai squad at the 2025 National Championship" />

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Our story</div>
            <h2>Built by a player, <span className="accent">for players</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>Teqball Mumbai was founded by Vinit Jain in 2021, two years after he became the first Indian to win an international teqball match at the 2019 Asian-Pacific Teqball Cup in China.</p>
            <p className="lede">Since then the club has grown into a complete ecosystem: a competitive squad, a city league that has brought 300+ athletes into the sport, and a development pathway that sent India&apos;s first teqball athlete to the Asian Youth Games.</p>
            <div className="btn-row"><Btn href="/founder" variant="outline" arrow>Meet the founder</Btn></div>
          </div>
          <figure className="split-media" style={{ margin: 0 }}>
            <Image src="/images/vinit-ronaldinho-2019-v2.jpg" alt="Vinit Jain with Ronaldinho, 2019" fill sizes="(max-width: 960px) 100vw, 600px" style={{ objectPosition: "center 20%" }} />
          </figure>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our mission" title={<>What we <span className="accent">do</span></>} />
          <div className="grid grid-3 reveal-group">
            {MISSION.map((m) => (
              <div className="card" key={m.t}><div className="icon">{m.icon}</div><h3>{m.t}</h3><p>{m.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Vision for India</div>
            <h2>Discover talent. Develop champions. <span className="accent">Represent India.</span></h2>
          </div>
          <ul className="checklist">
            {VISION.map((v) => <li key={v}><b>{v}</b></li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">The journey</div>
            <h2>Year by <span className="accent">year</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>From a single national title to a club competing across three continents.</p>
            <div className="btn-row"><Btn href="/achievements" variant="outline" arrow>Full record</Btn></div>
          </div>
          <div className="timeline">
            {JOURNEY.map(([y, t]) => <div className="tl" key={y}><div className="tl-year">{y}</div><div className="tl-body">{t}</div></div>)}
          </div>
        </div>
      </section>

      <CtaBand title="Be part of the next chapter" text="Train with the club, compete in the league, or partner with us to grow Indian teqball.">
        <Btn href="/join" arrow>Join the movement</Btn>
      </CtaBand>
    </>
  );
}
