import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand, Btn } from "@/components/ui";
import RulesToggle from "@/components/RulesToggle";
import { Ball, Users, Star, Trophy } from "@/components/icons";
import { MEDAL_GAMES, CLUB } from "@/data";

export const metadata: Metadata = {
  title: "What Is Teqball? Learn About the Football-Based Table Sport",
  description: "Teqball is a fast-paced football-based sport played on a specially curved table. Learn how singles and doubles work, the basic rules and how to get started.",
};

export default function SportPage() {
  return (
    <>
      <PageHero crumb="What is Teqball" title="What is teqball?" sub="A football-based sport played on a specially curved table, explained in under 60 seconds." />

      <section className="section">
        <div className="container">
          <p className="lede" style={{ maxWidth: 900, marginBottom: 40 }}>Teqball is a football-based sport played on a specially designed, curved table. It can be played in singles (one versus one) or doubles (two versus two), using a football and permitted body parts such as the feet, legs, head and chest. Players cannot use their hands or arms. The aim is to return the ball onto the opponent&apos;s side of the table while following the rules on touches, service and court positioning. Teqball combines ball control, coordination, timing, agility and tactical decision-making, and is played recreationally as well as competitively around the world.</p>
          <div className="grid grid-3 reveal-group">
            <div className="card"><div className="icon"><Ball /></div><h3>How you play</h3><p>Two players or pairs use football touches (no hands) to return the ball across a curved table, scoring points like table tennis.</p></div>
            <div className="card"><div className="icon"><Star /></div><h3>Why footballers play it</h3><p>Ball control, first touch, coordination, concentration and decision-making: the technical core of the game, trained in a small space.</p></div>
            <div className="card"><div className="icon"><Users /></div><h3>Who can play</h3><p>Beginners through elite athletes. The table adapts the game to every level, with no age or gender restrictions.</p></div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split">
          <div>
            <div className="eyebrow">The table</div>
            <h2>The world is <span className="accent">curved</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>The arched surface sends the ball back towards the player, keeping rallies alive. Matches are played with a standard size-5 football, kept at a lower pressure than a normal match ball.</p>
          </div>
          <div className="table-spec">
            <div><div className="n">3<small>m</small></div><div className="l">Table length</div></div>
            <div><div className="n">1.7<small>m</small></div><div className="l">Table width</div></div>
            <div><div className="n">0.76<small>m</small></div><div className="l">Height at the peak, where the net divides the sides</div></div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="A medal sport in Asia" title={<>On the programme at Asia&apos;s <span className="accent">biggest games</span></>} lede="Teqball is a medal sport at multi-sport games organised by the Olympic Council of Asia, giving Indian athletes a real route to compete for medals on the Asian stage." />
          <div className="grid grid-3 reveal-group">
            {MEDAL_GAMES.map((g) => (
              <div className="card" key={g.name}><div className="icon"><Trophy /></div><h3>{g.name}</h3><p>{g.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <div className="eyebrow">Where it comes from</div>
            <h2>Born in <span className="accent">Hungary</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>The idea was born in 2012, when former footballer Gábor Borsányi began experimenting with a curved table-tennis table to keep the ball bouncing back to his feet. Working with computer scientist Viktor Huszár, the first teqball table was built in 2014.</p>
            <p className="lede">Brazilian football legend Ronaldinho officially unveiled the sport in Budapest in 2016 and remains one of its global ambassadors.</p>
          </div>
          <div className="timeline">
            <div className="tl"><div className="tl-year">2018</div><div className="tl-body">Recognised by the <b>Olympic Council of Asia</b>.</div></div>
            <div className="tl"><div className="tl-year">2019</div><div className="tl-body">Recognised by the <b>Association of National Olympic Committees of Africa</b>.</div></div>
            <div className="tl"><div className="tl-year">2020</div><div className="tl-body">Full member of the <b>Global Association of International Sports Federations</b>.</div></div>
            <div className="tl"><div className="tl-year">2025</div><div className="tl-body">Debut at the <b>Asian Youth Games</b>. Teqball is a medal sport at the <b>Asian Games</b>, <b>Asian Indoor and Martial Arts Games</b> and <b>Asian Beach Games</b>, and is pursuing full Olympic recognition.</div></div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Rules" title={<>How a match <span className="accent">works</span></>} />
          <RulesToggle />
        </div>
      </section>

      <CtaBand title="Try it for yourself" text="Community sessions are open to all ages and levels. No experience needed.">
        <Btn href={CLUB.forms.train} arrow>Book a session</Btn>
      </CtaBand>
    </>
  );
}
