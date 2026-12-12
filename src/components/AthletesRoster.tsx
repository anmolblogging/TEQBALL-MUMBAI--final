"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ATHLETES, STAFF, getPerson } from "@/data";
import { PlayerCard } from "./ui";

const FILTERS: [string, string][] = [
  ["all", "All"], ["mens", "Men"], ["womens", "Women"], ["youth", "Youth"], ["senior", "Senior"],
  ["national-champions", "National champions"], ["international", "International"], ["alumni", "Alumni"],
];

export default function AthletesRoster() {
  const params = useSearchParams();
  const router = useRouter();
  const [filter, setFilter] = useState("all");

  // Old links used /athletes?id=…; send them to the player's own page.
  useEffect(() => {
    const id = params.get("id");
    if (id && getPerson(id)) router.replace(`/athletes/${id}`);
  }, [params, router]);

  const current = ATHLETES.filter((a) => !a.categories.includes("alumni"));
  const alumni = ATHLETES.filter((a) => a.categories.includes("alumni"));
  const list = useMemo(() => (filter === "all" ? null : ATHLETES.filter((a) => a.categories.includes(filter))), [filter]);
  const count = (k: string) => (k === "all" ? ATHLETES.length : ATHLETES.filter((a) => a.categories.includes(k)).length);

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter athletes">
        {FILTERS.map(([k, label]) => (
          <button key={k} type="button" aria-pressed={filter === k} className={`filter-btn${filter === k ? " active" : ""}`} onClick={() => setFilter(k)}>
            {label}<span className="count">{count(k)}</span>
          </button>
        ))}
      </div>

      {list ? (
        <div className="player-grid">{list.map((p) => <PlayerCard key={p.id} p={p} />)}</div>
      ) : (
        <>
          <div className="player-grid">{current.map((p) => <PlayerCard key={p.id} p={p} />)}</div>
          <div className="group-title"><h3>Coaching staff</h3></div>
          <div className="player-grid">{STAFF.map((p) => <PlayerCard key={p.id} p={p} />)}</div>
          <div className="group-title"><h3>Alumni</h3></div>
          <div className="player-grid">{alumni.map((p) => <PlayerCard key={p.id} p={p} />)}</div>
        </>
      )}
    </>
  );
}
