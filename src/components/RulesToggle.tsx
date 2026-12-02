import { Plus } from "./icons";

const RULES = [
  "Played with a standard football: size 5 is official.",
  "Singles (1v1) or doubles (2v2).",
  "Matches are best-of-three sets, each played to 12 points.",
  "Each serve gets two attempts to land legally; serve rotates every four points.",
  "No player may touch the ball twice in a row with the same body part, or return it twice in a row with the same body part.",
  "Each side gets up to three touches to send the ball back, with no hands or arms.",
  "In doubles, both partners must touch the ball before it crosses back over.",
  "Touching the table, or reaching into the opponent's side, isn't allowed.",
  "A ball that catches the table's edge is replayed, not scored.",
];

export default function RulesToggle() {
  return (
    <details className="accordion">
      <summary>The official rules, simplified<span className="plus"><Plus /></span></summary>
      <div className="acc-body">
        <ol className="rules">{RULES.map((r) => <li key={r}>{r}</li>)}</ol>
      </div>
    </details>
  );
}
