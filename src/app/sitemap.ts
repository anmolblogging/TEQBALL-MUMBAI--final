import type { MetadataRoute } from "next";
import { ALL_PEOPLE } from "@/data";
import { NAV_GROUPS } from "@/components/nav";

const BASE = "https://www.teqballmumbai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", ...NAV_GROUPS.flatMap((g) => g.links.map((l) => l.href))];
  return [
    ...pages.map((p) => ({ url: `${BASE}${p === "/" ? "" : p}`, priority: p === "/" ? 1 : 0.7 })),
    ...ALL_PEOPLE.map((p) => ({ url: `${BASE}/athletes/${p.id}`, priority: 0.5 })),
  ];
}
