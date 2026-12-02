import { resultKind, type AchievementRecord } from "@/data";
import { ResultBadge } from "./ui";

export default function ResultCard({ r }: { r: AchievementRecord }) {
  const k = resultKind(r.result);
  return (
    <article className={`result-card ${k}`}>
      <div className="meta"><span>{r.date}</span><ResultBadge result={r.result} /></div>
      <h4>{r.event}</h4>
      <div className="who">{r.athlete} <span style={{ color: "var(--muted)", fontWeight: 500 }}>· {r.discipline}</span></div>
      <div className="where">{r.location}</div>
    </article>
  );
}
