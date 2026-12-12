import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import StoryCard from "@/components/StoryCard";
import { STORIES } from "@/data/stories";

export const metadata: Metadata = {
  title: "Stories",
  description: "Athlete stories, championships, and the journey of Teqball Mumbai from Mumbai to the world.",
};

export default function StoriesPage() {
  return (
    <>
      <PageHero crumb="Stories" title="Stories from the movement" sub="Athlete stories, championships, and the journey from Mumbai to the world." />
      <section className="section section--alt">
        <div className="container">
          <div className="grid grid-3 reveal-group">
            {STORIES.map((s) => <StoryCard key={s.title} s={s} />)}
          </div>
        </div>
      </section>
    </>
  );
}
