import Link from "next/link";
import { resultKind, resultLabel, personHref, type AchievementRecord } from "@/data";

function Names({ names }: { names: string }) {
  const parts = names.split("/").map((s) => s.trim());
  return (
    <>
      {parts.map((n, i) => {
        const href = personHref(n);
        return <span key={n}>{i > 0 && " / "}{href ? <Link href={href}>{n}</Link> : n}</span>;
      })}
    </>
  );
}

/** A clean results table: medal, event, athletes, year. */
export default function ResultsList({ records }: { records: AchievementRecord[] }) {
  return (
    <div className="results-list">
      <div className="rl-head" aria-hidden>
        <span>Result</span><span>Event</span><span>Athletes</span><span>Year</span>
      </div>
      {records.map((r, i) => {
        const k = resultKind(r.result);
        return (
          <div className="rl-row" key={i}>
            <span className={`rl-medal ${k}`}><i />{resultLabel(r.result)}</span>
            <div className="rl-event">
              <b>{r.event}</b>
              <span>{r.discipline} · {r.location}</span>
            </div>
            <div className="rl-athletes"><Names names={r.athlete} /></div>
            <div className="rl-year">{r.year}</div>
          </div>
        );
      })}
    </div>
  );
}
