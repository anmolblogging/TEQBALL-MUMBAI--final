"use client";
import { useState } from "react";
import Link from "next/link";
import { RECORDS, resultKind, personHref } from "@/data";
import { ResultBadge } from "./ui";

const TYPES: [string, string][] = [["all", "All"], ["national", "National"], ["international", "International"], ["ayg", "Asian Youth Games"], ["trial", "Trials & qualifiers"]];
const years = [...new Set(RECORDS.map((r) => r.year))].sort((a, b) => b - a);

function Athletes({ names }: { names: string }) {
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

export default function AchievementsLedger() {
  const [year, setYear] = useState(years[0]);
  const [type, setType] = useState("all");
  const inYear = RECORDS.filter((r) => r.year === year);
  const rows = type === "all" ? inYear : inYear.filter((r) => r.type === type);
  const golds = inYear.filter((r) => resultKind(r.result) === "gold").length;
  const medals = inYear.filter((r) => ["gold", "silver", "bronze"].includes(resultKind(r.result))).length;
  const intl = inYear.filter((r) => r.type === "international" || r.type === "ayg").length;
  const types = TYPES.filter(([k]) => k === "all" || inYear.some((r) => r.type === k));

  return (
    <>
      <div className="year-tabs" role="tablist" aria-label="Season">
        {years.map((y) => (
          <button key={y} type="button" role="tab" aria-selected={y === year} className={`year-tab${y === year ? " active" : ""}`} onClick={() => { setYear(y); setType("all"); }}>
            {y}<span className="count">{RECORDS.filter((r) => r.year === y).length}</span>
          </button>
        ))}
      </div>
      <div className="ledger-summary" style={{ alignItems: "center" }}>
        <span><b>{inYear.length}</b> results</span>
        <span><b>{medals}</b> national medals</span>
        <span><b>{golds}</b> golds</span>
        <span><b>{intl}</b> international</span>
        {types.length > 2 && (
          <div className="type-filter">
            {types.map(([k, l]) => (
              <button key={k} type="button" aria-pressed={type === k} className={`filter-btn${type === k ? " active" : ""}`} style={{ height: 36, fontSize: 14 }} onClick={() => setType(k)}>{l}</button>
            ))}
          </div>
        )}
      </div>
      <div className="table-wrap">
        <div className="table-scroll">
          <table className="data responsive">
            <thead><tr><th>Event</th><th>Discipline</th><th>Athlete(s)</th><th>Location</th><th>Date</th><th>Result</th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={`${year}-${i}`}>
                  <td className="strong">{r.event}</td>
                  <td data-label="Discipline">{r.discipline}</td>
                  <td data-label="Athletes"><Athletes names={r.athlete} /></td>
                  <td data-label="Location" className="muted">{r.location}</td>
                  <td data-label="Date" className="muted">{r.date}</td>
                  <td><ResultBadge result={r.result} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
