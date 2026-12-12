import Link from "next/link";
import Image from "next/image";
import type { Story } from "@/data/stories";
import { ArrowRight } from "./icons";

// variant: "feature" = large photo card, "compact" = horizontal card with a
// number tile (both used on the home page); default = the standard grid card.
export default function StoryCard({ s, variant }: { s: Story; variant?: "feature" | "compact" }) {
  const sizes = variant === "feature"
    ? "(max-width: 960px) 100vw, 700px"
    : "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px";
  return (
    <Link href={s.href} className={`story-card${variant ? ` story-card--${variant}` : ""}`}>
      <div className={`story-media${s.image ? "" : " graphic"}`}>
        {s.image ? (
          <Image src={s.image} alt="" fill sizes={sizes} />
        ) : (
          s.graphic && <span className="big">{s.graphic.big}<small>{s.graphic.small}</small></span>
        )}
      </div>
      <div className="story-body">
        <div className="story-cat">{s.cat}</div>
        <h3>{s.title}</h3>
        <p>{s.teaser}</p>
        <span className="link-arrow">Read the story<ArrowRight /></span>
      </div>
    </Link>
  );
}
