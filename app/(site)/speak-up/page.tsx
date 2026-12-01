import type { Metadata } from "next";
import { pageMeta } from "../meta";
import { Button, Gradient, Icon, Note, PriceBlock } from "@/components/aw";
import WaitlistForm from "@/components/aw/WaitlistForm";
import { LINKS } from "../links";

// DRAFT copy (1 Dec 2026): for Alistair's review before launch.
// Web is free during the beta (Al, 1 Dec); Pro prices shown as coming.

export const metadata: Metadata = pageMeta(
  "Speak Up",
  "Speak Up is a speaking practice app by Alistair Webster. Practise real speaking situations, get feedback, and see yourself grow. Now in beta in your browser.",
  "/speak-up"
);

const WHAT = [
  {
    icon: "presentation",
    title: "Practise real situations",
    body: "Meetings, presentations, pitches, interviews, a toast. Rehearse the moments you actually face.",
  },
  {
    icon: "conversation",
    title: "Get specific feedback",
    body: "Warm, honest notes on every rep: what worked, and one thing to try next time.",
  },
  {
    icon: "pitch",
    title: "See yourself grow",
    body: "Your reps and progress save, so you can look back and see how far you’ve come.",
  },
  {
    icon: "spark",
    title: "Skills you’ll use every day",
    body: "A 30-day challenge builds clarity, structure and presence, one short lesson at a time.",
  },
];

export default function SpeakUpPage() {
  return (
    <section className="section legal-page">
      <div className="wrap ffg">
        <Note>Speak Up · beta</Note>
        <h1 className="aw-h aw-h-l">
          Grow as a speaker, <Gradient>in your own time.</Gradient>
        </h1>
        <p className="lede">
          Speak Up helps you get ready for the speaking moments in your life. Practise out loud, get feedback on what
          you said and how you said it, and watch your skills grow. It runs in your browser, so there&rsquo;s nothing
          to download.
        </p>
        <div className="ctas">
          <Button href={LINKS.speakUpApp} arrow external>
            Open Speak Up
          </Button>
        </div>
        <ul className="ffg-cards">
          {WHAT.map((c) => (
            <li key={c.title} className="aw-panel">
              <Icon name={c.icon} circle />
              <h2>{c.title}</h2>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
        <div className="ffg-why">
          <h2 className="aw-h aw-h-m">Why I made it</h2>
          <p>
            Most of us only practise speaking when it counts, which is the worst time to learn. As a speaking coach, I
            wanted something anyone could use on their own: a safe place to try things out, hear honest feedback, and
            build skills that show up in everyday conversations, not just big talks.
          </p>
        </div>
        <div className="ffg-why">
          <h2 className="aw-h aw-h-m">What it costs</h2>
          <p>Speak Up is free on the web while it&rsquo;s in beta. After that, Speak Up Pro will be:</p>
          <div className="speakup-prices">
            <PriceBlock amount="£7.99" label="a month" />
            <PriceBlock amount="£59.99" label="a year" detail="About £5 a month" />
          </div>
          <p>
            Want more support? A year of Speak Up is included with my{" "}
            <a href="/coaching">eight-week coaching programme</a>.
          </p>
        </div>
        <div className="ffg-why">
          <h2 className="aw-h aw-h-m">It&rsquo;s a beta</h2>
          <p>
            I&rsquo;m opening it to a small group first, so expect the odd rough edge. If something breaks or confuses
            you, I&rsquo;d love to hear about it at <a href="mailto:mail@alistairwebster.com">mail@alistairwebster.com</a>. An iPhone app
            is on the way.
          </p>
          <WaitlistForm label="Want to hear when it opens to everyone? Leave your email." />
        </div>
      </div>
    </section>
  );
}
