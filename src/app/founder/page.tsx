import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, CtaBand, Btn, ArrowLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "The Founder · Vinit Jain",
  description: "Vinit Jain: national champion, the first Indian to win an international teqball match, founder of Teqball Mumbai and Team India coach at the 2025 Asian Youth Games.",
};

export default function FounderPage() {
  return (
    <>
      <PageHero crumb="The Founder" title="The journey behind the movement" sub="From representing India to building the country's leading teqball club." />

      <section className="section">
        <div className="container split split--top split--aside">
          <aside className="founder-aside">
            <figure className="founder-photo" style={{ margin: 0 }}>
              <Image src="/images/vinit-ronaldinho-2019-v2.jpg" alt="Vinit Jain with Ronaldinho at the 2019 Asian-Pacific Teqball Cup, China" width={900} height={1200} sizes="(max-width: 960px) 100vw, 380px" priority />
            </figure>
            <figcaption className="caption">Vinit Jain with Ronaldinho at the 2019 Asian-Pacific Teqball Cup, China.</figcaption>
            <dl className="facts" style={{ marginTop: 24 }}>
              <div><dt>Role</dt><dd>Founder, President &amp; Team India Coach</dd></div>
              <div><dt>Club</dt><dd>Teqball Mumbai</dd></div>
              <div><dt>Founded</dt><dd>2021</dd></div>
              <div><dt>FITEQ ranking</dt><dd>Top-100, Men&apos;s Singles</dd></div>
              <div><dt>National titles</dt><dd>4 Golds since 2019</dd></div>
            </dl>
            <div style={{ marginTop: 20 }}><ArrowLink href="/athletes/vinitjain">Athlete profile &amp; full record</ArrowLink></div>
          </aside>

          <div className="prose">
            <h3>The beginning</h3>
            <p>Before teqball, Vinit Jain was already a multi-sport athlete: leading India&apos;s U-21 team at the Minifootball World Cup in Prague (2018), and winning Bronze at both the Minifootball National Championship (2018) and the Futsal National Championship (2019).</p>
            <h3>The athlete</h3>
            <p>Before Teqball Mumbai existed, Vinit was already India&apos;s top competitor, winning Gold in Men&apos;s Singles at the 1st Teqball National Championship in 2019.</p>
            <h3>Representing India</h3>
            <p>That same year he became the first Indian to win an international teqball match, finishing fifth at the 1st Asian-Pacific Teqball Cup in China.</p>

            <blockquote className="quote" style={{ margin: "44px 0" }}>
              <p>The first Indian to win an international teqball match. Asian-Pacific Teqball Cup, China, 2019.</p>
            </blockquote>

            <h3>Building Teqball Mumbai</h3>
            <p>In 2021 Vinit founded Teqball Mumbai, and won Gold in Men&apos;s Doubles at the 1st Teqball Beach National Championship the same year. Over the seasons that followed he took the club&apos;s athletes across three continents: World Series events in Paris, Poland and Vietnam; World Championships in Germany and Thailand; and national titles in Erode, Nashik and Mumbai. All the while he kept competing himself, winning Gold in Men&apos;s Singles at both the 2023 and 2024 National Championships.</p>
            <h3>The next chapter</h3>
            <p>In 2025 Vinit stepped into a new role as Team India coach at the Asian Youth Games in Bahrain, guiding Teqball Mumbai&apos;s Atharva Sakpal to a ninth-place finish on the international stage. In 2026 he topped the Men&apos;s Singles Asian Games Selection Trials in Nashik.</p>
          </div>
        </div>
      </section>

      <CtaBand title="Train under the founder's system" text="The same pathway that took Vinit to the international stage is open to every athlete at Teqball Mumbai.">
        <Btn href="/train" arrow>Train with us</Btn>
        <Btn href="/road-to-the-world" variant="ghost">The pathway</Btn>
      </CtaBand>
    </>
  );
}
