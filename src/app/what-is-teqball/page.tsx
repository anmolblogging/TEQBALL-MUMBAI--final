import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand, Btn } from "@/components/ui";
import RulesToggle from "@/components/RulesToggle";
import { Ball, Users, Star } from "@/components/icons";

export const metadata: Metadata = {
  title: "What is Teqball",
  description: "Teqball is a football-based sport played on a curved table. How it's played, the table, the rules and its history.",
};

export default function SportPage() {
  return (
    <>
      <PageHero crumb="What is Teqball" title="What is teqball?" sub="A football-based sport played on a specially curved table, explained in under 60 seconds." />

      <section className="section">
        <div className="container">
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
            <div className="tl"><div className="tl-year">2025</div><div className="tl-body">Debut at the <b>Asian Youth Games</b>, after appearances at the Asian Beach Games and European Games. The sport is now pursuing full Olympic recognition.</div></div>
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
        <Btn href="/train" arrow>Book a session</Btn>
      </CtaBand>
    </>
  );
}
