import Image from "next/image";
import Link from "next/link";
import { StatBar, SectionHead, Btn, CtaBand, PlayerCard } from "@/components/ui";
import ResultsList from "@/components/ResultsList";
import StoryCard from "@/components/StoryCard";
import { ArrowRight, Users, Trophy, Handshake } from "@/components/icons";
import { getPerson, RECORDS, resultKind, LEAGUE_WINNERS, NATIONAL_MEDALS, NATIONAL_MEDALS_TOTAL, type Person } from "@/data";
import { STORIES } from "@/data/stories";

const FEATURED = ["vinitjain", "shizakhan", "atharvasakpal", "glennwilliams"].map(getPerson).filter(Boolean) as Person[];
const RANK = { gold: 0, silver: 1 } as Record<string, number>;
const LATEST = RECORDS.filter((r) => r.year >= 2024 && resultKind(r.result) in RANK)
  .sort((a, b) => b.year - a.year || RANK[resultKind(a.result)] - RANK[resultKind(b.result)])
  .slice(0, 6);

const JOURNEY = [
  ["2019", <>Vinit Jain wins <b>India&apos;s first-ever international teqball match</b> at the 1st Asian-Pacific Teqball Cup, China.</>],
  ["2021", <>Vinit Jain <b>founds Teqball Mumbai</b> and wins Gold at the 1st Teqball Beach National Championship.</>],
  ["2022–24", <>The squad competes across <b>three continents</b>: World Series in Paris, Poland and Vietnam; World Championships in Germany, Thailand and Vietnam.</>],
  ["2025", <>Atharva Sakpal represents India at the <b>Asian Youth Games, Bahrain</b>, with Vinit Jain as Team India coach.</>],
  ["2026", <>Vinit Jain <b>tops the Men&apos;s Singles</b> Asian Games Selection Trials in Nashik.</>],
] as const;

export default function Home() {
  const latestSeason = LEAGUE_WINNERS[LEAGUE_WINNERS.length - 1];
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
        <div className="hero-content">
          <div className="eyebrow-chip"><i />Est. 2021 · Andheri, Mumbai</div>
          <h1>From Mumbai. For India. <em>Built for the world.</em></h1>
          <p className="hero-lede">India&apos;s high-performance teqball club: a national-standard squad, a talent pathway, and the training ground behind the country&apos;s first Asian Youth Games teqball representative.</p>
          <div className="btn-row">
            <Btn href="/athletes" arrow>Meet the squad</Btn>
            <Btn href="/train" variant="ghost">Train with us</Btn>
          </div>
        </div>
        <figure className="hero-figure">
          <div className="frame">
            <Image src="/images/nationals-nashik-2025.jpg" alt="Teqball Mumbai athletes at the 6th Teqball Open National Championship, Nashik, June 2025" fill priority sizes="(max-width: 960px) 100vw, 560px" />
          </div>
          <figcaption>The squad at the 6th Teqball Open National Championship, Nashik, June 2025.</figcaption>
        </figure>
        </div>
      </section>
      <div className="section">
        <h2>Who we are</h2>
        <p className="lede">Teqball Mumbai is a high-performance teqball club and ecosystem founded by Vinit Jain in 2021, running an athlete development pathway, the Mumbai Teq League, and the training ground behind India&apos;s Asian Youth Games teqball representative, built around teqball, the football-based table sport now on the programme at major multi-sport games across Asia.</p>
        <div className="cta-row" style={{ marginTop: 22 }}><Link className="btn btn-primary" href="/about">Read more</Link></div>
      </div>

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Who we are</div>
            <h2>India&apos;s home of <span className="accent">high-performance</span> teqball</h2>
            <p className="lede" style={{ marginTop: 20 }}>Founded by Vinit Jain in 2021, Teqball Mumbai is a high-performance teqball club and athlete-development ecosystem in Andheri, Mumbai, built around a football-based table sport that is now a medal sport at the Asian Games, the Asian Indoor and Martial Arts Games and the Asian Beach Games.</p>
            <ul className="checklist" style={{ marginTop: 28 }}>
              <li><b>An athlete pathway</b> from first touch to national selection</li>
              <li><b>The Mumbai Teq League</b>, the city&apos;s season-long competition</li>
              <li><b>National champions</b> in singles, doubles, mixed, youth and sub-junior</li>
              <li><b>A medal sport in Asia:</b> Asian Games, Asian Indoor and Martial Arts Games, Asian Beach Games</li>
            </ul>
            <div className="btn-row"><Btn href="/about" variant="outline" arrow>Our story</Btn></div>
          </div>
          <figure className="split-media" style={{ margin: 0 }}>
            <Image src="/images/vinit-ronaldinho-2019-v2.jpg" alt="Founder Vinit Jain with Ronaldinho at the 2019 Asian-Pacific Teqball Cup, China" fill sizes="(max-width: 960px) 100vw, 600px" style={{ objectPosition: "center 20%" }} />
            <div className="media-badge">Vinit Jain &amp; Ronaldinho<small>Asian-Pacific Teqball Cup, China, 2019</small></div>
          </figure>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="The squad" title={<>Meet the <span className="accent">athletes</span></>} link="/athletes" linkLabel="Full squad" />
          <div className="player-grid reveal-group">
            {FEATURED.map((p) => <PlayerCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      <section className="feature-band">
        <div className="container">
          <div className="feature-top">
            <div>
              <div className="eyebrow">Asian Youth Games · Bahrain 2025</div>
              <h2>From our club to the Asian stage</h2>
            </div>
            <div>
              <p>In October 2025 teqball made its debut at the Asian Youth Games. Teqball Mumbai&apos;s Atharva Sakpal wore India&apos;s colours in Men&apos;s Singles, with club founder Vinit Jain serving as Team India coach.</p>
              <Link href="/asian-youth-games" className="feature-link">Read the story<ArrowRight /></Link>
            </div>
          </div>
          <dl className="feature-stats">
            <div><dt>9th</dt><dd>Atharva Sakpal&apos;s finish in Men&apos;s Singles</dd></div>
            <div><dt>1st</dt><dd>Time teqball featured at the Asian Youth Games</dd></div>
            <div><dt>Coach</dt><dd>Vinit Jain led Team India as head coach</dd></div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Latest results" title={<>On the <span className="accent">podium</span></>} link="/achievements" linkLabel="All achievements" />
          <ResultsList records={LATEST} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our journey" title="From Mumbai to the world" lede="Seven years from a first international win to a national team coaching role, and a squad that has competed on three continents." link="/about" linkLabel="The full journey" />
          <ol className="journey-track">
            {JOURNEY.map(([y, t]) => <li key={y}><span className="jt-year">{y}</span><span className="jt-dot" aria-hidden /><p>{t}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Get involved" title={<>Find your <span className="accent">place</span> in the club</>} />
          <div className="grid grid-3 reveal-group">
            <Link href="/train" className="card card--hover card-link">
              <div className="icon"><Users /></div>
              <h3>Train with us</h3>
              <p>Five programmes, from weekly community sessions for beginners to the daily elite squad.</p>
              <span className="link-arrow">Find your programme<ArrowRight /></span>
            </Link>
            <Link href="/league" className="card card--hover card-link">
              <div className="icon"><Trophy /></div>
              <h3>Mumbai Teq League</h3>
              <p>Seven seasons, 300+ athletes. Season {latestSeason.season} champions: {latestSeason.team}. Register interest for Season {latestSeason.season + 1}.</p>
              <span className="link-arrow">Explore the league<ArrowRight /></span>
            </Link>
            <Link href="/sponsors" className="card card--hover card-link">
              <div className="icon"><Handshake /></div>
              <h3>Partner with us</h3>
              <p>Athlete partnerships, jersey branding, league and event sponsorship, and grassroots programmes.</p>
              <span className="link-arrow">Partnership options<ArrowRight /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Stories" title={<>Inside the <span className="accent">movement</span></>} link="/stories" linkLabel="More stories" />
          <div className="grid grid-3 reveal-group">
            {STORIES.slice(0, 3).map((s) => <StoryCard key={s.title} s={s} />)}
          </div>
        </div>
      </section>

      <CtaBand title="Build the future of Indian teqball with us" text="Play, train, compete, partner or host an event. However you want in, there's a path for you.">
        <Btn href="/join" arrow>Join the movement</Btn>
        <Btn href="/train" variant="ghost">View programmes</Btn>
      </CtaBand>
    </>
  );
}
