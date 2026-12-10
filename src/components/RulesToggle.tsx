import { Plus } from "./icons";

const BASICS = [
  "Players: teqball is played as singles (1 vs 1) or doubles (2 vs 2).",
  "Scoring: a match is generally played as best of three sets. A set is played to 12 points, and the deciding set must be won by at least two points.",
  "Use of the body: players may use any body part except the hands and arms to play the ball.",
  "Three-touch limit: a player or team can use a maximum of three touches to return the ball.",
  "No consecutive same-body-part touches: a player cannot touch the ball twice in a row with the same body part, and cannot return the ball twice in a row using the same body part.",
  "No contact: players must not touch the table or their opponent during play.",
];

const SERVING = [
  "Service attempts: each player or team has two attempts to make a successful serve.",
  "Service rotation: under the FITEQ rules effective 16 May 2026, service changes after every two points.",
  "Doubles: teammates must pass the ball to each other at least once during their team's return, while staying within the three-touch limit.",
  "Edgeball: if the ball hits the designated upper edge during a rally, the rally is replayed. The 2026 rules clarify how the service attempt is resumed after an edgeball.",
];

export default function RulesToggle() {
  return (
    <details className="accordion" open>
      <summary>Teqball rules explained: how to play<span className="plus"><Plus /></span></summary>
      <div className="acc-body">
        <p style={{ marginBottom: 18 }}>A beginner-friendly summary, not a replacement for the full FITEQ Official Rules and Regulations. Competitions always follow the latest official regulations.</p>
        <h4 style={{ marginBottom: 10 }}>The basics</h4>
        <ol className="rules">{BASICS.map((r) => <li key={r}>{r}</li>)}</ol>
        <h4 style={{ margin: "26px 0 10px" }}>Serving &amp; doubles</h4>
        <ol className="rules">{SERVING.map((r) => <li key={r}>{r}</li>)}</ol>
        <p style={{ marginTop: 18 }}>A point is won when the opposing player or team commits a fault or fails to make a valid return. Official competition rules contain more detail on service position, court boundaries, net situations, faults and match procedures. Read the <a href="https://www.fiteq.org/" target="_blank" rel="noopener noreferrer">Official Teqball Rules</a> on the FITEQ website.</p>
      </div>
    </details>
  );
}
