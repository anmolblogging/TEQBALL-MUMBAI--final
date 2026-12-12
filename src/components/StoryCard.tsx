import Link from "next/link";
import Image from "next/image";
import type { Story } from "@/data/stories";
import { ArrowRight } from "./icons";

export default function StoryCard({ s }: { s: Story }) {
  return (
    <Link href={s.href} className="story-card">
      <div className={`story-media${s.image ? "" : " graphic"}`}>
        {s.image ? (
          <Image src={s.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" />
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
