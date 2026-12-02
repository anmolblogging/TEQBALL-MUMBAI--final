export type NavLink = { href: string; label: string; desc?: string };
export type NavGroup = { label: string; links: NavLink[] };

export const NAV_GROUPS: NavGroup[] = [
  { label: "The Club", links: [
    { href: "/about", label: "About", desc: "Our story, mission and journey" },
    { href: "/founder", label: "The Founder", desc: "Vinit Jain, from player to Team India coach" },
    { href: "/sponsors", label: "Partners", desc: "The brands behind the club" },
  ]},
  { label: "Athletes", links: [
    { href: "/athletes", label: "The Squad", desc: "Every athlete and coach" },
    { href: "/achievements", label: "Achievements", desc: "The full competition record" },
    { href: "/road-to-the-world", label: "Road to the World", desc: "Our athlete development pathway" },
  ]},
  { label: "Competitions", links: [
    { href: "/asian-youth-games", label: "Asian Youth Games", desc: "Bahrain 2025" },
    { href: "/league", label: "Mumbai Teq League", desc: "Seven seasons of city competition" },
    { href: "/events", label: "Events & Gallery", desc: "Where we've been and what's next" },
  ]},
  { label: "Get Involved", links: [
    { href: "/train", label: "Train With Us", desc: "Five programmes for every level" },
    { href: "/join", label: "Join the Movement", desc: "Play, train, partner or host" },
    { href: "/stories", label: "Stories", desc: "Inside the club" },
  ]},
  { label: "The Sport", links: [
    { href: "/what-is-teqball", label: "What is Teqball", desc: "Rules, table and history" },
    { href: "/more-than-a-sport", label: "More Than a Sport", desc: "Teqball and football" },
  ]},
];
