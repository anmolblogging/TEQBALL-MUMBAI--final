import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand, Btn } from "@/components/ui";
import { CLUB } from "@/data";

export const metadata: Metadata = {
  title: "Train With Us",
  description: "Five teqball programmes in Mumbai: elite, development, beginner & community, corporate & group, and school & college.",
};

const PROGRAMS = [
  { level: "Level 01", name: "Beginner & Community", desc: "Your first touch of teqball, in a welcoming, open session.", who: "New players, all ages", freq: "Weekly drop-in", sel: "Open to all", cta: "Join a session", subject: "Community session enquiry" },
  { level: "Level 02", name: "Development Programme", desc: "Structured coaching for athletes building toward competition.", who: "Athletes building toward competition", freq: "3–4 sessions / week", sel: "Open assessment", cta: "Apply", subject: "Development programme application" },
  { level: "Level 03", name: "Elite Athlete Programme", desc: "Daily high-performance training for the selection track.", who: "Competitive, selection-track athletes", freq: "Daily, structured", sel: "By trial or invitation", cta: "Apply", subject: "Elite programme application", featured: true },
  { level: "Groups", name: "Corporate & Group", desc: "Team-building and group sessions, run by club coaches.", who: "Companies, teams, groups", freq: "Booked sessions", sel: "Open", cta: "Enquire", subject: "Corporate & group enquiry" },
  { level: "Institutions", name: "School & College", desc: "Bring teqball into your PE programme or campus.", who: "Students and institutions", freq: "Term-based", sel: "Institutional partnership", cta: "Enquire", subject: "School & college enquiry" },
];

export default function TrainPage() {
  return (
    <>
      <PageHero crumb="Train With Us" title="Train with us" sub="Five programmes. One ecosystem. Whether it's your first touch or you're chasing national selection, there's a place for you." />
      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Programmes" title={<>Find where you <span className="accent">fit</span></>} />
          <div className="grid grid-3 reveal-group">
            {PROGRAMS.map((p) => (
              <div className={`card program${p.featured ? " featured" : ""}`} key={p.name}>
                <div className="level">{p.level}</div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <dl>
                  <div><dt>Who it&apos;s for</dt><dd>{p.who}</dd></div>
                  <div><dt>Frequency</dt><dd>{p.freq}</dd></div>
                  <div><dt>Selection</dt><dd>{p.sel}</dd></div>
                </dl>
                <Btn href={CLUB.forms.train} variant={p.featured ? "light" : "outline"} arrow>{p.cta}</Btn>
              </div>
            ))}
            <div className="card program" style={{ background: "var(--red)", borderColor: "var(--red)", color: "#fff" }}>
              <div className="level" style={{ color: "#fff", opacity: 0.85 }}>Not sure?</div>
              <h3 style={{ color: "#fff" }}>Talk to a coach</h3>
              <p style={{ color: "rgba(255,255,255,0.88)" }}>Tell us your age, experience and goals, and we&apos;ll point you to the right programme.</p>
              <div style={{ marginTop: "auto", paddingTop: 24 }}><Btn href={CLUB.phoneHref} variant="light" arrow>Call {CLUB.phone}</Btn></div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Ready for your first session?" text="Fill in the Train With Us form and a coach will get back to you with the right programme, timings and next steps.">
        <Btn href={CLUB.forms.train} arrow>Fill the training form</Btn>
        <Btn href="/road-to-the-world" variant="ghost">The pathway</Btn>
      </CtaBand>
    </>
  );
}
