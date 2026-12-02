import type { Metadata } from "next";
import { PageHero, Btn } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero crumb="404" title="Out of play" sub="The page you're looking for doesn't exist or has moved.">
      <div className="btn-row">
        <Btn href="/" arrow>Back to home</Btn>
        <Btn href="/athletes" variant="ghost">Meet the squad</Btn>
      </div>
    </PageHero>
  );
}
