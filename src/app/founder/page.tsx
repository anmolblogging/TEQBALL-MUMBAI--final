import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, CtaBand, Btn, ArrowLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Vinit Jain | Founder of Teqball Mumbai & Indian Teqball Athlete",
  description: "Meet Vinit Jain, founder of Teqball Mumbai, national teqball champion and Team India Coach at the 2025 Asian Youth Games in Bahrain.",
};

export default function FounderPage() {
  return (
    <>
      <PageHero crumb="The Founder" title="The journey behind the movement" sub="Discover talent. Develop champions. Represent India." />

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
              <div><dt>National titles</dt><dd>5 Golds since 2019</dd></div>
            </dl>
            <div style={{ marginTop: 20 }}><ArrowLink href="/athletes/vinitjain">Athlete profile &amp; full record</ArrowLink></div>
          </aside>

          <div className="prose">
            <h3>The beginning</h3>
            <p>Before teqball, Vinit Jain was already a multi-sport athlete: leading India&apos;s U-21 team at the Minifootball World Cup in Prague (2018), and winning Bronze at both the Minifootball National Championship (2018) and the Futsal National Championship (2019).</p>
            <h3>The athlete</h3>
            <p>Vinit Jain is a national-level teqball athlete and coach committed to developing the sport in India. After discovering teqball in 2019, he won Men&apos;s Singles Gold at the inaugural Teqball National Championship.</p>
            <h3>Representing India</h3>
            <p>That same year he became the first Indian to win an international teqball match, finishing fifth in Men&apos;s Singles at the 1st Asian-Pacific Teqball Cup in China.</p>

            <blockquote className="quote" style={{ margin: "44px 0" }}>
              <p>The first Indian to win an international teqball match. Asian-Pacific Teqball Cup, China, 2019.</p>
            </blockquote>

            <h3>Building Teqball Mumbai</h3>
            <p>In 2021, Vinit founded Teqball Mumbai with a larger purpose: to build the coaching structure, competitive opportunities and athlete-development pathway that he wished had existed when he began. The same year he won Men&apos;s Doubles Gold at the 1st Teqball Beach National Championship. Since then he has helped grow a club and league ecosystem, supported athletes competing nationally and internationally, and continued to represent India through competition and coaching.</p>
            <p>All the while he kept competing himself, winning Men&apos;s Singles Gold at the 2022, 2023 and 2024 National Championships, and taking the club&apos;s athletes across three continents: World Series events in Paris, Poland and Vietnam, and World Championships in Germany and Thailand.</p>
            <h3>The next chapter</h3>
            <p>In 2025 he served as Team India Coach at the Asian Youth Games in Bahrain, where Teqball Mumbai athlete Atharva Sakpal represented India and finished ninth in Men&apos;s Singles. In 2026, Vinit topped the Men&apos;s Singles Asian Games Selection Trials in Nashik, and won both Men&apos;s Singles and Men&apos;s Doubles (with Dev Panchal) at the National Qualifiers for the 2026 World Championship.</p>
            <p>For Vinit, Teqball Mumbai is bigger than a club. It is an effort to make sure the next generation of talented Indian athletes has access to coaching, competition and a clearer route towards representing the country.</p>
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
