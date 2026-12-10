import type { Metadata } from "next";
import { PageHero, StatBar, SectionHead, CtaBand, Btn } from "@/components/ui";
import { LEAGUE_WINNERS, personHref, CLUB } from "@/data";
import { Trophy } from "@/components/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mumbai Teq League | Competitive Teqball League in Mumbai",
  description: "Explore the Mumbai Teq League, a three-month athlete-development competition featuring Mumbai's top teqball players, franchise teams and emerging talent.",
};

export default function LeaguePage() {
  const seasons = [...LEAGUE_WINNERS].reverse();
  const titles = LEAGUE_WINNERS.reduce<Record<string, number>>((a, w) => ((a[w.team] = (a[w.team] ?? 0) + 1), a), {});
  const [topTeam, topCount] = Object.entries(titles).sort((a, b) => b[1] - a[1])[0];
  return (
    <>
      <PageHero crumb="Mumbai Teq League" title="Mumbai Teq League" sub="Seven seasons completed. 300+ athletes involved. One city. One league. A platform to compete and grow." />
      <StatBar stats={[
        { n: String(LEAGUE_WINNERS.length), l: "Seasons completed" },
        { n: "300+", l: "Athletes, all-time" },
        { n: "48", l: "Players in Season 7" },
        { n: `${topCount}×`, l: `Titles for ${topTeam}, the most successful team` },
      ]} />

      <section className="section">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">The league</div>
            <h2>Where Mumbai <span className="accent">competes</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>The Mumbai Teq League is Teqball Mumbai&apos;s flagship athlete-development and competitive league programme. Built to give players a serious platform to train, perform and compete, it brings together some of the strongest teqball talent in Mumbai, alongside promising athletes looking to prove themselves.</p>
            <p className="lede">Across seven completed seasons, the league has welcomed more than 300 athletes. Each season runs for approximately three months and is built around team competition, player development and the pursuit of the title. A typical season features six to eight franchise owners or teams and 45 to 55 players. Season 7 concluded with 48 players.</p>
            <p className="lede">The league is highly competitive. Mumbai&apos;s leading players take part, including athletes who have represented or competed for India, and players gain match experience, tactical understanding and consistency under pressure in front of the wider teqball community.</p>
            <div className="btn-row"><Btn href={CLUB.forms.league} arrow>Register for Season {LEAGUE_WINNERS.length + 1}</Btn></div>
          </div>
          <div className="keyfacts reveal-group" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
            <div><div className="k">Seasons</div><div className="v">7</div><div className="s">Seasons completed</div></div>
            <div><div className="k">Athletes</div><div className="v">300+</div><div className="s">Across all seasons</div></div>
            <div><div className="k">Season 7</div><div className="v">48</div><div className="s">Players</div></div>
            <div><div className="k">Duration</div><div className="v">~3 months</div><div className="s">Typical season</div></div>
            <div><div className="k">Teams</div><div className="v">6–8</div><div className="s">Franchise teams / owners</div></div>
            <div><div className="k">Players</div><div className="v">45–55</div><div className="s">Typical player range</div></div>
            <div><div className="k">Talent</div><div className="v">Elite</div><div className="s">Mumbai&apos;s best players</div></div>
            <div><div className="k">Format</div><div className="v">Development</div><div className="s">League format</div></div>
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

      <CtaBand title={`Play in Season ${LEAGUE_WINNERS.length + 1}`} text="More than a tournament: the league connects training with real competition and helps identify emerging talent. Register now and we'll be in touch.">
        <Btn href={CLUB.forms.league} arrow>Register for the league</Btn>
      </CtaBand>
    </>
  );
}
