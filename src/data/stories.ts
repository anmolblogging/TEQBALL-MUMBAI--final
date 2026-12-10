// Editorial cards. Each one is written only from facts already published on
// the site and links to the page that tells that story in full.
export type Story = {
  cat: string;
  title: string;
  teaser: string;
  href: string;
  image?: string;
  graphic?: { big: string; small: string };
};

export const STORIES: Story[] = [
  {
    cat: "International journey",
    title: "From our club to the Asian stage",
    teaser: "Teqball's debut at the Asian Youth Games, Bahrain 2025, with Atharva Sakpal in India's colours and Vinit Jain as Team India coach.",
    href: "/asian-youth-games",
    graphic: { big: "9th", small: "Bahrain 2025" },
  },
  {
    cat: "The founder",
    title: "The first Indian to win an international teqball match",
    teaser: "How Vinit Jain went from a 2019 national title and a historic win in China to building the country's leading club.",
    href: "/founder",
    image: "/images/vinit-ronaldinho-2019-v2.jpg",
  },
  {
    cat: "Mumbai Teq League",
    title: "Seven seasons, 300+ athletes",
    teaser: "The city league that builds the club's roster, and the teams that have lifted the trophy since Season 1.",
    href: "/league",
    graphic: { big: "S7", small: "Penta TC champions" },
  },
  {
    cat: "Championships",
    title: "A squad on the podium at Nashik 2025",
    teaser: "Medals across singles, doubles and mixed at the 6th Teqball Open National Championship, plus youth and sub-junior titles.",
    href: "/achievements",
    image: "/images/nationals-nashik-2025.jpg",
  },
  {
    cat: "Athlete pathway",
    title: "The road to the world, in six stages",
    teaser: "Train, qualify, compete, go global, reach the Asian and world stage, and inspire the next generation: the pathway behind every Teqball Mumbai athlete.",
    href: "/road-to-the-world",
    graphic: { big: "06", small: "Stages" },
  },
  {
    cat: "The sport",
    title: "Why footballers play teqball",
    teaser: "First touch, control and decision-making: what the curved table teaches, and why it keeps crossing paths with football.",
    href: "/more-than-a-sport",
    graphic: { big: "3", small: "Touches max" },
  },
];
