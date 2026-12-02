import type { Metadata } from "next";
import { PageHero, StatBar } from "@/components/ui";
import AchievementsLedger from "@/components/AchievementsLedger";
import { RECORDS, resultKind } from "@/data";

export const metadata: Metadata = {
  title: "Achievements",
  description: "The official record of Teqball Mumbai: every national championship, international result and selection trial since 2019.",
};

export default function AchievementsPage() {
  const golds = RECORDS.filter((r) => resultKind(r.result) === "gold" && r.type === "national").length;
  const medals = RECORDS.filter((r) => ["gold", "silver", "bronze"].includes(resultKind(r.result))).length;
  const intl = RECORDS.filter((r) => r.type === "international" || r.type === "ayg").length;
  return (
    <>
      <PageHero crumb="Achievements" title="Achievements" sub="The official record of Teqball Mumbai: every championship, international appearance and selection trial, season by season." image="/images/nationals-nashik-2025.jpg" imageAlt="The squad at the 6th Teqball Open National Championship, Nashik, June 2025" />
      <StatBar stats={[
        { n: String(golds), l: "National gold medals" },
        { n: String(medals), l: "National medals in total" },
        { n: String(intl), l: "International results" },
        { n: String(RECORDS.length), l: "Results on record since 2019" },
      ]} />
      <section className="section">
        <div className="container">
          <AchievementsLedger />
        </div>
      </section>
    </>
  );
}
