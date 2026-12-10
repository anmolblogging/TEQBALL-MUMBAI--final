import type { Metadata } from "next";
import { PageHero, CtaBand, Btn } from "@/components/ui";
import { Pathway, type Stage } from "@/components/Pathway";
import { CLUB } from "@/data";

export const metadata: Metadata = {
  title: "Road to the World | Teqball Athlete Development Pathway in India",
  description: "Train with Teqball Mumbai and follow a structured athlete pathway from your first session to national competition and potential international representation.",
};

const STAGES: Stage[] = [
  {
    name: "Train",
    tagline: "Train with us",
    intro: [
      "Start with beginner or development training.",
      "Build ball control, movement, coordination, technique, fitness and an understanding of the game in a structured, welcoming environment.",
    ],
    focus: [
      "Introduction to teqball and its fundamentals",
      "Ball control and coordination",
      "Movement, balance and agility",
      "Technique and fitness",
      "Understanding the rules and format",
    ],
    goal: "Build strong fundamentals and a real connection with the sport.",
  },
  {
    name: "Qualify",
    tagline: "Perform & qualify for the national stage",
    intro: [
      "Progress through structured training, internal assessments and competitive opportunities.",
      "Athletes who meet the relevant standards can pursue qualification for district, state or national-level events, as applicable.",
    ],
    focus: [
      "Structured coaching programmes",
      "Internal assessments",
      "Club and Mumbai Teq League competition",
      "Match preparation and strategy",
      "Qualification for district, state and national events",
    ],
    goal: "Turn training into results that open the door to national competition.",
  },
  {
    name: "Compete",
    tagline: "Compete & achieve at national level",
    intro: [
      "Test your skills against the country's strongest players.",
      "National performances, rankings and selection criteria help determine the next opportunities available to each athlete.",
    ],
    focus: [
      "National championships",
      "Selection trials and qualifiers",
      "High-performance training",
      "Performance analysis",
      "Mental preparation and match management",
    ],
    goal: "Compete consistently at the highest level of Indian teqball.",
  },
  {
    name: "Go global",
    tagline: "Earn international rankings & compete abroad",
    intro: [
      "Athletes who qualify for international events can compete for rankings, experience and results on the international circuit.",
      "Strong performances help build an athlete's profile and future opportunities.",
    ],
    focus: [
      "FITEQ international events",
      "International ranking points",
      "International match experience",
      "Travel and competition readiness",
      "Advanced tactical preparation",
    ],
    goal: "Build an international profile through results on the world circuit.",
  },
  {
    name: "Asia & world",
    tagline: "Pursue the Asian & world stage",
    intro: [
      "Depending on age category, event eligibility, national selection and qualification regulations, athletes may have opportunities to pursue competitions organised under the Olympic Council of Asia (OCA).",
      "These include the Asian Youth Games, Asian Games, Asian Indoor and Martial Arts Games, and Asian Beach Games, where teqball is part of the programme. Athletes may also target FITEQ international events and World Championships.",
    ],
    focus: [
      "Asian Youth Games",
      "Asian Games",
      "Asian Indoor and Martial Arts Games",
      "Asian Beach Games",
      "FITEQ World Championships",
    ],
    goal: "Represent India on the Asian and world stage.",
  },
  {
    name: "Inspire",
    tagline: "Inspire the next generation",
    intro: [
      "The journey does not end at representation.",
      "Experienced athletes can become role models, mentors and contributors to the next generation of Indian teqball.",
    ],
    focus: [
      "Mentoring emerging athletes",
      "Supporting grassroots growth",
      "Developing leadership qualities",
      "Creating future coaches, leaders and champions",
    ],
    goal: "Build an ecosystem where today's athletes inspire tomorrow's champions.",
  },
];

export default function RoadPage() {
  return (
    <>
      <PageHero crumb="Road to the World" title="The road to the world" sub="Every athlete's journey begins with a first touch. At Teqball Mumbai, we turn that first experience into a structured development journey through coaching, training, competition and performance opportunities." />
      <section className="section section--alt">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">The athlete pathway</div><h2>From first touch to <span className="accent">representing India</span></h2></div></div>
          <Pathway stages={STAGES} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <blockquote className="quote">
            <p>Our promise is not to guarantee a place on the world stage. It is to provide committed athletes with coaching, preparation, competition exposure and guidance to pursue that opportunity.</p>
          </blockquote>
        </div>
      </section>
      <CtaBand title="Start at step one" text="The pathway is earned through hard work, results and the applicable selection criteria. It starts with your first session.">
        <Btn href={CLUB.forms.train} arrow>Train with us</Btn>
        <Btn href="/train" variant="ghost">See the programmes</Btn>
      </CtaBand>
    </>
  );
}
