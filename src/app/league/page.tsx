import type { Metadata } from "next";
import { PageHero, StatBar, SectionHead, CtaBand, Btn } from "@/components/ui";
import { LEAGUE_WINNERS, personHref } from "@/data";
import { Trophy } from "@/components/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mumbai Teq League",
  description: "The Mumbai Teq League: seven seasons, 300+ athletes, and the city competition where the Teqball Mumbai roster is built.",
};

export default function LeaguePage() {
  const seasons = [...LEAGUE_WINNERS].reverse();
  const titles = LEAGUE_WINNERS.reduce<Record<string, number>>((a, w) => ((a[w.team] = (a[w.team] ?? 0) + 1), a), {});
  const [topTeam, topCount] = Object.entries(titles).sort((a, b) => b[1] - a[1])[0];
  return (
    <>
      <PageHero crumb="Mumbai Teq League" title="Mumbai Teq League" sub="A season-long city competition for players of every level, and the place where the club's roster is built." />
      <StatBar stats={[
        { n: String(LEAGUE_WINNERS.length), l: "Seasons completed" },
        { n: "300+", l: "Athletes, all-time" },
        { n: "48", l: "Players in Season 7" },
        { n: `${topCount}×`, l: `Titles for ${topTeam}, the most successful team` },
      ]} />

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">The league</div>
            <h2>Where Mumbai <span className="accent">competes</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>The Mumbai Teq League gives players of every level a competitive, season-long stage, feeding directly into Teqball Mumbai&apos;s wider athlete pathway.</p>
            <p className="lede">Across seven seasons, more than 300 athletes from across the city have taken part. Season 7 concluded with 48 players.</p>
            <div className="btn-row"><Btn href="/join" arrow>Register interest for Season {LEAGUE_WINNERS.length + 1}</Btn></div>
          </div>
          <div className="grid">
            <div className="card"><div className="eyebrow" style={{ marginBottom: 8 }}>Title sponsor</div><h3 style={{ margin: 0 }}>Max Protein</h3></div>
            <div className="card"><div className="eyebrow" style={{ marginBottom: 8 }}>Kit partner</div><h3 style={{ margin: 0 }}>Royal Sports</h3></div>
            <div className="card"><div className="eyebrow" style={{ marginBottom: 8 }}>Recovery partner</div><h3 style={{ margin: 0 }}>Upurfit</h3></div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Roll of honour" title={<>Season <span className="accent">champions</span></>} />
          <div className="champions reveal-group">
            {seasons.map((w, i) => {
              const href = personHref(w.captain);
              return (
                <div className={`champ${i === 0 ? " latest" : ""}`} key={w.season}>
                  <span className="num" aria-hidden>{w.season}</span>
                  <div className="season">Season {w.season}{i === 0 ? " · Latest" : ""}</div>
                  <h4>{w.team}</h4>
                  <div className="cap">Captain: {href ? <Link href={href}>{w.captain}</Link> : w.captain}</div>
                  <span className="trophy" style={{ color: i === 0 ? "var(--gold)" : "var(--red)" }}><Trophy /></span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand title={`Play in Season ${LEAGUE_WINNERS.length + 1}`} text="Open to players of every level. Register your interest and we'll be in touch when registrations open.">
        <Btn href="/join" arrow>Register interest</Btn>
      </CtaBand>
    </>
  );
}
