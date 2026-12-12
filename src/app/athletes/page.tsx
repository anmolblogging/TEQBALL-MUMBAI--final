import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero, CtaBand, Btn } from "@/components/ui";
import AthletesRoster from "@/components/AthletesRoster";

export const metadata: Metadata = {
  title: "The Squad",
  description: "Meet the Teqball Mumbai squad: national champions, international competitors, youth talent and the coaching staff behind them.",
};

export default function AthletesPage() {
  return (
    <>
      <PageHero crumb="The Squad" title="The Squad" sub="National champions, international competitors and the next generation of Indian teqball, with the coaches who develop them." />
      <section className="section">
        <div className="container">
          <Suspense fallback={null}><AthletesRoster /></Suspense>
        </div>
      </section>
      <CtaBand title="Think you've got the touch?" text="Our development and elite programmes are how athletes join the squad. Trials and open assessments run through the season.">
        <Btn href="/train" arrow>Apply to train</Btn>
      </CtaBand>
    </>
  );
}
