import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ALL_PEOPLE, ATHLETES, getPerson, medalCount, partnerOf, personHref, recordsFor, splitName } from "@/data";
import { PlayerCard, ResultBadge, SectionHead, CtaBand, Btn } from "@/components/ui";

export function generateStaticParams() {
  return ALL_PEOPLE.map((p) => ({ id: p.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = getPerson(id);
  if (!p) return {};
  return {
    title: `${p.name} · ${p.tag.replace(" · Teqball Mumbai", "")}`,
    description: `${p.name}, ${p.tag.replace(" · Teqball Mumbai", "")} at Teqball Mumbai. ${p.headline ?? ""}`.trim(),
  };
}

const CATEGORY_LABEL: Record<string, string> = {
  mens: "Men", womens: "Women", youth: "Youth", senior: "Senior",
  "national-champions": "National champion", international: "International", alumni: "Alumni",
};

function splitAchievement(a: string) {
  const i = a.indexOf(" - ");
  return i > 0 ? { badge: a.slice(0, i), text: a.slice(i + 3) } : { badge: "", text: a };
}

export default async function AthletePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getPerson(id);
  if (!p) notFound();

  const { first, last } = splitName(p.name);
  const recs = recordsFor(p.name);
  const m = medalCount(p.name);
  const tag = p.tag.replace(" · Teqball Mumbai", "");
  const isStaff = !!p.staff;
  const nationalMedals = m.gold + m.silver + m.bronze;
  const summary = recs.length
    ? `${p.name} has ${recs.length} recorded ${recs.length === 1 ? "result" : "results"} with Teqball Mumbai` +
      (nationalMedals ? `, including ${nationalMedals} national ${nationalMedals === 1 ? "medal" : "medals"}` : "") +
      (m.intl ? `${nationalMedals ? " and" : ", including"} ${m.intl} international ${m.intl === 1 ? "appearance" : "appearances"}` : "") + "."
    : null;
  const more = ATHLETES.filter((a) => a.id !== p.id && a.name !== p.name && a.categories.some((c) => p.categories.includes(c) && c !== "mens" && c !== "womens")).slice(0, 4);
  const altProfile = ALL_PEOPLE.find((x) => x.name === p.name && x.id !== p.id);

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <div className="text">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden>/</span>
              <Link href="/athletes">The Squad</Link><span aria-hidden>/</span>
              <span>{p.name}</span>
            </nav>
            <span className="first">{first}</span>
            <h1>{last}</h1>
            {p.headline && <p className="tagline">{p.headline}</p>}
            <div className="chips">
              <span className="pill pill--red">{tag}</span>
              {p.categories.filter((c) => c !== "mens" && c !== "womens").map((c) => (
                <span key={c} className={`pill${c === "national-champions" ? " pill--gold" : ""}`}>{CATEGORY_LABEL[c] ?? c}</span>
              ))}
            </div>
          </div>
          <div className="profile-plate" aria-hidden>
            <Image className="crest-wm" src="/images/crest.png" alt="" width={360} height={360} />
            <span className="mono">{p.initials}</span>
          </div>
        </div>
      </section>

      <div className="profile-stats">
        <div className="container">
          <div className="ps"><div className="n"><i style={{ background: "var(--gold)" }} />{m.gold}</div><div className="l">National gold</div></div>
          <div className="ps"><div className="n"><i style={{ background: "var(--silver)" }} />{m.silver}</div><div className="l">National silver</div></div>
          <div className="ps"><div className="n"><i style={{ background: "var(--bronze)" }} />{m.bronze}</div><div className="l">National bronze</div></div>
          <div className="ps"><div className="n">{m.intl}</div><div className="l">International results</div></div>
          <div className="ps"><div className="n">{recs.length}</div><div className="l">Results on record</div></div>
        </div>
      </div>

      <section className="section">
        <div className="container split split--top split--wide">
          <div>
            <div className="eyebrow">Career highlights</div>
            <h2 style={{ marginBottom: 24 }}>Highlights</h2>
            {!p.sampleBio && p.bio && <p className="lede" style={{ marginBottom: 24 }}>{p.bio}</p>}
            {summary && <p className="lede" style={{ marginBottom: 28 }}>{summary}</p>}
            {p.achievements.length ? (
              <ul className="highlights">
                {p.achievements.map((a) => {
                  const { badge, text } = splitAchievement(a);
                  return <li key={a}>{badge ? <ResultBadge result={badge} /> : <span />}<span>{text}</span></li>;
                })}
              </ul>
            ) : (
              <p className="lede">Competition highlights will appear here as {first || p.name} competes for the club.</p>
            )}
          </div>
          <aside>
            <div className="eyebrow">Profile</div>
            <dl className="facts">
              <div><dt>Name</dt><dd>{p.name}</dd></div>
              <div><dt>Club</dt><dd>{p.club || "Teqball Mumbai"}</dd></div>
              <div><dt>Role</dt><dd>{tag}</dd></div>
              {p.coach && <div><dt>Head coach</dt><dd>{p.coach}</dd></div>}
              <div><dt>Active since</dt><dd>{recs.length ? Math.min(...recs.map((r) => r.year)) : "—"}</dd></div>
            </dl>
            {altProfile && (
              <p style={{ marginTop: 20, fontSize: 15 }}>
                {isStaff ? "Also on the playing squad: " : "Also part of the coaching staff: "}
                <Link href={`/athletes/${altProfile.id}`} className="link-arrow" style={{ fontSize: 15 }}>{isStaff ? "Athlete profile" : "Coach profile"}</Link>
              </p>
            )}
          </aside>
        </div>
      </section>

      {recs.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <SectionHead eyebrow="Competition record" title="Results by year" link="/achievements" linkLabel="Club achievements" />
            <div className="table-wrap">
              <div className="table-scroll">
                <table className="data responsive">
                  <thead><tr><th>Year</th><th>Event</th><th>Discipline</th><th>Partner</th><th>Location</th><th>Result</th></tr></thead>
                  <tbody>
                    {recs.map((r, i) => {
                      const partner = partnerOf(r, p.name);
                      const href = partner && !partner.includes("/") ? personHref(partner) : null;
                      return (
                        <tr key={i}>
                          <td data-label="Year">{r.date}</td>
                          <td className="strong">{r.event}</td>
                          <td data-label="Discipline">{r.discipline}</td>
                          <td data-label="Partner">{partner ? (href ? <Link href={href}>{partner}</Link> : partner) : "—"}</td>
                          <td data-label="Location" className="muted">{r.location}</td>
                          <td><ResultBadge result={r.result} /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="The squad" title="More athletes" link="/athletes" linkLabel="Full squad" />
            <div className="player-grid">{more.map((x) => <PlayerCard key={x.id} p={x} />)}</div>
          </div>
        </section>
      )}

      <CtaBand title="Train where champions are made" text="Every athlete on this page came through the Teqball Mumbai pathway.">
        <Btn href="/train" arrow>Train with us</Btn>
      </CtaBand>
    </>
  );
}
