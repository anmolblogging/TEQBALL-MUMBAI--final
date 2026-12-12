import type { Metadata } from "next";
import { PageHero, StatBar } from "@/components/ui";
import AchievementsLedger from "@/components/AchievementsLedger";
import { RECORDS, NATIONAL_MEDALS, NATIONAL_MEDALS_TOTAL } from "@/data";

export const metadata: Metadata = {
  title: "Achievements",
  description: "The official record of Teqball Mumbai: every national championship, international result and selection trial since 2019.",
};

export default function AchievementsPage() {
  return (
    <>
      <PageHero crumb="Achievements" title="Achievements" sub="The official record of Teqball Mumbai: every championship, international appearance and selection trial, season by season." image="/images/nationals-nashik-2025.jpg" imageAlt="The squad at the 6th Teqball Open National Championship, Nashik, June 2025" />
      <StatBar stats={[
        { n: String(NATIONAL_MEDALS.gold), l: "National gold medals" },
        { n: String(NATIONAL_MEDALS.silver), l: "National silver medals" },
        { n: String(NATIONAL_MEDALS.bronze), l: "National bronze medals" },
        { n: String(NATIONAL_MEDALS_TOTAL), l: "National medals in total" },
      ]} />
      <section className="section">
        <div className="container">
          <AchievementsLedger />
        </div>
      </section>
    </>
  );
}
