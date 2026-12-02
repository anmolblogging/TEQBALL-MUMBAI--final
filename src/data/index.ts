import athletes from "./athletes.json";
import staff from "./staff.json";
import records from "./records.json";
import league from "./league.json";
import type { Person, AchievementRecord, LeagueWinner } from "./types";

export const ATHLETES = athletes as Person[];
export const STAFF = staff as Person[];
export const RECORDS = records as AchievementRecord[];
export const LEAGUE_WINNERS = league as LeagueWinner[];
export type { Person, AchievementRecord, LeagueWinner };

export const ALL_PEOPLE = [...ATHLETES, ...STAFF];

export function getPerson(id: string) {
  return ALL_PEOPLE.find((p) => p.id === id);
}

export function splitName(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return { first: "", last: parts[0] };
  return { first: parts.slice(0, -1).join(" "), last: parts[parts.length - 1] };
}

export type ResultKind = "gold" | "silver" | "bronze" | "intl" | "trial" | "coach";

export function resultKind(result: string): ResultKind {
  const r = result.toLowerCase();
  if (r.startsWith("gold") || r.startsWith("champion")) return "gold";
  if (r.startsWith("silver")) return "silver";
  if (r.startsWith("bronze")) return "bronze";
  if (r.includes("trial")) return "trial";
  if (r.includes("coach")) return "coach";
  return "intl";
}

/** Short badge text for a result, e.g. "Gold", "Rank 9", "1st trials". */
export function resultLabel(result: string) {
  const r = result.replace(/\s*\(.*\)$/, "");
  if (/ranked\s+(\d+)/i.test(r)) return r.replace(/ranked\s+(\d+)\w*/i, "Rank $1");
  if (/in trials/i.test(r)) return r.replace(/\s*in trials/i, " · Trials");
  return r;
}

export function recordsFor(name: string) {
  return RECORDS.filter((r) => r.athlete.split("/").map((s) => s.trim()).includes(name)).sort(
    (a, b) => b.year - a.year,
  );
}

export function medalCount(name: string) {
  const rs = recordsFor(name);
  const c = { gold: 0, silver: 0, bronze: 0, intl: 0, total: rs.length };
  for (const r of rs) {
    const k = resultKind(r.result);
    if (k === "gold" || k === "silver" || k === "bronze") c[k]++;
    if (r.type === "international" || r.type === "ayg") c.intl++;
  }
  return c;
}

/** Partners named in a record other than this person. */
export function partnerOf(record: AchievementRecord, name: string) {
  const others = record.athlete.split("/").map((s) => s.trim()).filter((n) => n !== name);
  return others.join(" / ");
}

export function personHref(name: string) {
  const p = ATHLETES.find((a) => a.name === name);
  return p ? `/athletes/${p.id}` : null;
}

export const CLUB = {
  email: "teqballclubofmumbai@gmail.com",
  phone: "+91 74000 80650",
  phoneHref: "tel:+917400080650",
  whatsapp: "https://wa.me/917400080650",
  instagram: "https://www.instagram.com/teqballmumbai",
  facebook: "https://www.facebook.com/teqballmumbai/",
  location: "Andheri, Mumbai, Maharashtra",
};

export const PARTNERS = [
  { name: "Mumbai City FC", role: "Football partner" },
  { name: "All Stars FC", role: "Football partner" },
  { name: "Royal Sports", role: "Kit partner" },
  { name: "Max Protein", role: "Protein partner" },
  { name: "Upurfit", role: "Recovery partner" },
];
