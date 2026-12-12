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
  if (r.includes("trial") || r.includes("qualifier")) return "trial";
  if (r.includes("coach")) return "coach";
  return "intl";
}

/** Short badge text for a result, e.g. "Gold", "Rank 9", "1st trials". */
export function resultLabel(result: string) {
  const r = result.replace(/\s*\(.*\)$/, "");
  if (/ranked\s+(\d+)/i.test(r)) return r.replace(/ranked\s+(\d+)\w*/i, "Rank $1");
  if (/in trials/i.test(r)) return r.replace(/\s*in trials/i, " · Trials");
  if (/in qualifiers/i.test(r)) return r.replace(/\s*in qualifiers/i, " · Qualifiers");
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
  email: "marketing@teqballmumbai.com",
  phone: "+91 74000 80650",
  phoneHref: "tel:+917400080650",
  whatsapp: "https://wa.me/917400080650",
  instagram: "https://www.instagram.com/teqballmumbai",
  facebook: "https://www.facebook.com/teqballmumbai/",
  location: "Andheri, Mumbai, Maharashtra",
  forms: {
    league: "https://forms.gle/D9KZQtuGmfUuseuy9",
    train: "https://forms.gle/wgRuFdNDbLbiL46B7",
    partner: "https://forms.gle/aA7Zheosm6CeknWd6",
  },
};

/** Club-wide national medal tally (supplied by the club). */
export const NATIONAL_MEDALS = { gold: 23, silver: 24, bronze: 20 };
export const NATIONAL_MEDALS_TOTAL = NATIONAL_MEDALS.gold + NATIONAL_MEDALS.silver + NATIONAL_MEDALS.bronze;

/** Multi-sport games where teqball is a medal sport. */
export const MEDAL_GAMES = [
  { name: "Asian Games", desc: "The continent's flagship multi-sport event, organised by the Olympic Council of Asia." },
  { name: "Asian Indoor and Martial Arts Games", desc: "The OCA's indoor multi-sport games, with teqball on the medal programme." },
  { name: "Asian Beach Games", desc: "Teqball's beach format, played for medals on the sand." },
];

/** Official / programme partners. */
export const PARTNERS = [
  { name: "Royal Sports", role: "Kit partner", logo: "/images/brands/royalsports.png", desc: "Supporting the club and its athletes with team kit and sporting apparel." },
  { name: "RiteBite Max Protein", role: "Protein partner", logo: "/images/brands/maxprotein.png", desc: "Supporting the club's athlete and performance-focused initiatives." },
  { name: "hydRo365", role: "Hydration partner", desc: "Supporting hydration and athlete well-being across training and sporting activities." },
  { name: "SoleD India", role: "Court-grip accessory partner", desc: "Supporting athletes with court-grip accessories designed to help them stay confident and secure during play." },
];

/** Organisations the club has partnered with. */
export const PARTNERED_WITH = [
  { name: "Mumbai City FC", desc: "Football and sporting collaboration." },
  { name: "All Stars FC", desc: "Football and sporting collaboration." },
  { name: "Jamnabai Narsee School", desc: "Teqball activation at the Cascade event." },
  { name: "Teqball India Federation", desc: "National-level teqball ecosystem and development." },
  { name: "FITEQ", desc: "The international governing body for teqball." },
];

/** Brands that have worked with the club and the Mumbai Teq League. */
export const BRANDS = [
  { name: "Mojoco Coconut Water", logo: "/images/brands/mojoco.png" },
  { name: "Alpha 8", logo: "/images/brands/alpha8.png" },
  { name: "Food Strong", logo: "/images/brands/foodstrong.png" },
  { name: "SportVot", logo: "/images/brands/sportvot.png" },
  { name: "RiteBite Max Protein", logo: "/images/brands/maxprotein.png" },
  { name: "The Whole Truth", logo: "/images/brands/wholetruth.png" },
  { name: "Bandra Buzz", logo: "/images/brands/bandrabuzz.png" },
  { name: "Sach Kahoon", logo: "/images/brands/sachkahoon.png" },
  { name: "DG Socks", logo: "/images/brands/dgsocks.png" },
  { name: "Le'Sac", logo: "/images/brands/lesac.png" },
  { name: "Royal Sports", logo: "/images/brands/royalsports.png" },
  { name: "Kleinetics", logo: "/images/brands/kleinetics.png" },
  { name: "Decathlon", logo: "/images/brands/decathlon.png" },
  { name: "Solasta Innovations", logo: "/images/brands/solasta.png" },
  { name: "Polka Pop", logo: "/images/brands/polkapop.png" },
  { name: "Fast&Up", logo: "/images/brands/fastandup.png" },
  { name: "Hudle", logo: "/images/brands/hudle.png" },
  { name: "Simply Gaming", logo: "/images/brands/simplygaming.png" },
  { name: "Matrix", logo: "/images/brands/matrix.png" },
  { name: "Future Stars Sports Academy", logo: "/images/brands/fssa.png" },
  { name: "Bulldog's Bar & Grill", logo: "/images/brands/bulldogs.png" },
  { name: "Nivia", logo: "/images/brands/nivia.png" },
  { name: "Pair A Dice", logo: "/images/brands/pairadice.png" },
  { name: "Ureco", logo: "/images/brands/ureco.png" },
  { name: "Bright Outdoor Media", logo: "/images/brands/bright.png" },
  { name: "HopUp", logo: "/images/brands/hopup.png" },
  { name: "Nutrone", logo: "/images/brands/nutrone.png" },
  { name: "Epigamia", logo: "/images/brands/epigamia.png" },
];
