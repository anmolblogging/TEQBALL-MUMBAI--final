import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHead, CtaBand, Btn } from "@/components/ui";
import { Target, Flag, Users, Globe, School, Trophy, Handshake } from "@/components/icons";

export const metadata: Metadata = {
  title: "About Teqball Mumbai | Teqball Club, Athlete Development & Training in Mumbai",
  description: "Discover Teqball Mumbai, a high-performance teqball club founded by Vinit Jain. Train, compete and progress through structured coaching, athlete development and the Mumbai Teq League.",
};

const MISSION = [
  { Icon: Target, t: "Coaching and training", d: "A structured environment for beginners and competitive players to develop technique, ball control, movement, fitness, tactics and match awareness." },
  { Icon: Users, t: "Athlete development", d: "Identifying committed and talented players, supporting their progression and helping them prepare for higher levels of competition." },
  { Icon: Trophy, t: "League and competition", d: "Organising the Mumbai Teq League, giving athletes regular match experience, team-based competition and a platform to perform." },
  { Icon: Globe, t: "National and international pathway", d: "Helping athletes work towards the standards required for national competition and potential international selection, subject to eligibility, qualification and selection rules." },
  { Icon: School, t: "Grassroots and community growth", d: "Introducing teqball through schools, colleges, workshops and community initiatives to widen access and build awareness." },
  { Icon: Handshake, t: "Partnerships and ecosystem", d: "Working with sporting organisations, schools, teams and commercial partners to support participation, training and the long-term development of teqball." },
];

const BUILT = [
  ["Start with the sport and learn", "The early work involved learning the game, developing practical coaching knowledge and building the foundations needed to train players."],
  ["Create a training environment", "A regular place for players to learn skills, improve technique and fitness, understand tactics and train consistently under coaches."],
  ["Build a competition pathway", "The Mumbai Teq League gives players a structured, competitive platform to test themselves, gain match experience and develop over a season."],
  ["Connect performance with opportunity", "Supporting athletes as they progress through club training, local competition, national-level events and, where selected and eligible, international competitions."],
  ["Grow the sport beyond the club", "Introducing teqball to schools, colleges and communities, developing coaches and building partnerships that help the sport reach more people."],
] as const;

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
  ["2022", <>Vinit Jain wins <b>Gold in Men&apos;s Singles</b> at the Senior National Championship, Erode, and the club makes its international debut at the World Series (Paris, Poland) and World Championship (Germany).</>],
  ["2023", <>The club&apos;s busiest international year: <b>Dubai, Spain, Thailand and Vietnam</b>, alongside four national titles in Nashik.</>],
  ["2024", <>Vinit Jain wins <b>Gold at the National Championship, Mumbai</b>, and the squad competes at the World Championship, Vietnam.</>],
  ["2025", <>Atharva Sakpal wins <b>National Youth Gold</b> and represents India at the <b>Asian Youth Games, Bahrain</b>, with Vinit Jain as Team India coach.</>],
  ["2026", <>Mumbai Teq League <b>Season 7</b> concludes with 48 players. Vinit Jain tops the Men&apos;s Singles <b>Asian Games Selection Trials</b> in Nashik and wins Men&apos;s Singles and Men&apos;s Doubles at the <b>National Qualifiers for the 2026 World Championship</b>.</>],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About" title="About the club" sub="Discover teqball. Develop your game. Compete for something bigger." image="/images/nationals-nashik-2025.jpg" imageAlt="The Teqball Mumbai squad at the 2025 National Championship" />

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Our story</div>
            <h2>Built by a player, <span className="accent">for players</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>Teqball Mumbai is a high-performance teqball club and athlete-development ecosystem based in Andheri, Mumbai. Founded in 2021 by Vinit Jain, the club is building a structured pathway for players to discover teqball, develop their skills, compete at national level and pursue opportunities on the international stage.</p>
            <p className="lede">More than a place to play, Teqball Mumbai brings together professional coaching, athlete development, competitive leagues, grassroots programmes, community initiatives and sporting partnerships. From beginners and young aspiring athletes to experienced competitors, every player gets an environment to learn, improve and challenge their potential.</p>
            <p className="lede">The club organises the Mumbai Teq League, which has completed seven seasons and welcomed more than 300 athletes. Its athletes have competed at national and international events, including the Asian Youth Games, while the club continues to introduce the sport through schools, colleges and community activations.</p>
            <div className="btn-row"><Btn href="/founder" variant="outline" arrow>Meet the founder</Btn></div>
          </div>
          <figure className="split-media" style={{ margin: 0 }}>
            <Image src="/images/vinit-ronaldinho-2019-v2.jpg" alt="Vinit Jain with Ronaldinho, 2019" fill sizes="(max-width: 960px) 100vw, 600px" style={{ objectPosition: "center 20%" }} />
          </figure>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Why we started</div>
            <h2>Why Teqball Mumbai was <span className="accent">founded</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>Discovering a sport is only the beginning of an athlete&apos;s journey. When Vinit Jain discovered teqball in 2019, he experienced first-hand how difficult it was to enter a new sport without an established coaching structure, regular competition or a clear pathway to progress.</p>
            <p className="lede">After becoming India&apos;s first National Men&apos;s Singles Teqball Champion and winning an international match, he saw an opportunity to build an ecosystem: a place where beginners could discover teqball, committed players could receive structured coaching, talented athletes could compete regularly, and the best performers could work towards representing India.</p>
            <p className="lede">The purpose remains straightforward: make the pathway that was difficult to find easier for the next athlete to access.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 26, marginBottom: 18 }}>How Teqball Mumbai was built</h3>
            <div className="timeline">
              {BUILT.map(([t, d], i) => <div className="tl" key={t}><div className="tl-year">0{i + 1}</div><div className="tl-body"><b>{t}.</b> {d}</div></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we do" title={<>Where Teqball Mumbai <span className="accent">stands</span></>} lede="Teqball Mumbai has grown from a club founded in 2021 into an established teqball training, competition and athlete-development platform in Mumbai, connecting grassroots participation with high-performance sport." />
          <div className="grid grid-3 reveal-group">
            {MISSION.map((m) => (
              <div className="card card--hover card--bgicon" key={m.t}><m.Icon className="card-bg-icon" /><h3>{m.t}</h3><p>{m.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head vision-head">
            <div>
              <div className="eyebrow">Vision for India</div>
              <h2>Discover talent. Develop champions. <span className="accent">Represent India.</span></h2>
            </div>
            <p className="lede">Our mission is to discover talent, develop athletes and create meaningful opportunities to represent Mumbai and India. Our next stage is to strengthen our coaching and operating team, expand access through additional training hubs, build sustainable partnerships and widen the pathway for athletes across Mumbai and, over time, other parts of India.</p>
          </div>
          <ol className="vision-grid reveal-group">
            {VISION.map((v, i) => <li key={v}><span className="vision-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span><b>{v}</b></li>)}
          </ol>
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
