import type { Metadata } from "next";
import { pageMeta } from "../meta";
import { Button, Gradient, Icon, Note, PriceBlock } from "@/components/aw";
import WaitlistForm from "@/components/aw/WaitlistForm";
import { LINKS } from "../links";

// DRAFT copy (1 Dec 2026): for Alistair's review before launch.
// Check the free week and prices against the purchases setup before going live.

export const metadata: Metadata = pageMeta(
  "Speak Up",
  "Speak Up is Alistair Webster's speaking practice app: a minute of practice a day, with warm, specific feedback on every rep. Now in beta in your browser.",
  "/speak-up"
);

const WHAT = [
  {
    icon: "mic",
    title: "Speak for a minute",
    body: "Pick a prompt, a scenario or your own idea, and just talk.",
  },
  {
    icon: "conversation",
    title: "Get real feedback",
    body: "Warm, specific notes on every rep: what worked, and one thing to try next.",
  },
  {
    icon: "calendar",
    title: "A 30-day challenge",
    body: "Short daily lessons that build, one skill at a time.",
  },
  {
    icon: "pitch",
    title: "See yourself improve",
    body: "Your reps and progress save, so you can watch it add up.",
  },
];

export default function SpeakUpPage() {
  return (
    <section className="section legal-page">
      <div className="wrap ffg">
        <Note>Speak Up · beta</Note>
        <h1 className="aw-h aw-h-l">
          A gym for <Gradient>your speaking.</Gradient>
        </h1>
        <p className="lede">
          Speak Up is my speaking practice app. A minute or two a day, out loud, with feedback that helps you get a
          little better each time. It runs in your browser, so there&rsquo;s nothing to download.
        </p>
        <div className="ctas">
          <Button href={LINKS.speakUpApp} arrow external>
            Open Speak Up
          </Button>
          <Button href="/coaching" variant="secondary">
            Coaching with me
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
            Coaching sessions are where things click. Practice is where they stick. I wanted something my clients could
            use between our calls, and that anyone could use to get a bit braver, a few minutes at a time.
          </p>
        </div>
        <div className="ffg-why">
          <h2 className="aw-h aw-h-m">What it costs</h2>
          <p>Start free for your first week. After that, Speak Up Pro is:</p>
          <div className="speakup-prices">
            <PriceBlock amount="£7.99" label="a month" />
            <PriceBlock amount="£59.99" label="a year" detail="About £5 a month" />
          </div>
          <p>
            It&rsquo;s included for a year with my <a href="/coaching">eight-week coaching programme</a>.
          </p>
        </div>
        <div className="ffg-why">
          <h2 className="aw-h aw-h-m">It&rsquo;s a beta</h2>
          <p>
            I&rsquo;m opening it to a small group first, so expect the odd rough edge. If something breaks or confuses
            you, I&rsquo;d love to hear about it at <a href={LINKS.email}>hello@alistairwebster.com</a>. An iPhone app
            is on the way.
          </p>
          <WaitlistForm label="Want to hear when it opens to everyone? Leave your email." />
        </div>
      </div>
    </section>
  );
}
