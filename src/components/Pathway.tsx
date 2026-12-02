"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "./icons";

export type Stage = { name: string; tagline: string; intro: string[]; focus: string[]; goal: string };

export function Pathway({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const s = stages[active];
  const num = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <>
      <div className="pathway-steps" role="tablist" aria-label="Pathway stages">
        {stages.map((st, i) => (
          <button
            type="button" role="tab" id={`stage-tab-${i}`} aria-controls="stage-panel" aria-selected={i === active}
            className={`path-step${i === active ? " active" : ""}${i < active ? " done" : ""}`}
            key={st.name} onClick={() => setActive(i)}
          >
            <div className="num">{num(i)}</div><h4>{st.name}</h4><p>{st.tagline}</p>
          </button>
        ))}
      </div>
      <div className="path-progress" aria-hidden><span style={{ width: `${((active + 1) / stages.length) * 100}%` }} /></div>

      <div className="stage-panel" key={s.name} id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${active}`}>
        <div>
          <div className="eyebrow">Stage {num(active)} · {s.name}</div>
          <h3>{s.tagline}</h3>
          <p className="lead">{s.intro[0]}</p>
          {s.intro.slice(1).map((p) => <p className="body" key={p}>{p}</p>)}
          <div className="stage-goal"><div className="k">The goal</div><p>{s.goal}</p></div>
        </div>
        <div>
          <div className="eyebrow">Focus areas</div>
          <ul className="checklist">{s.focus.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="stage-nav">
            <button type="button" className="btn btn--outline btn--sm" disabled={active === 0} onClick={() => setActive(active - 1)}>
              <ArrowLeft />{active > 0 ? stages[active - 1].name : ""}
            </button>
            <button type="button" className="btn btn--primary btn--sm" disabled={active === stages.length - 1} onClick={() => setActive(active + 1)}>
              {active < stages.length - 1 ? stages[active + 1].name : ""}<ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
