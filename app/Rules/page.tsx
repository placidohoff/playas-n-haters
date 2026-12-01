import type { Metadata } from "next";
import Link from "next/link";
import BannerArt from "@/components/BannerArt";
import CardDiagram from "@/components/CardDiagram";
import HowToPlayStepper from "@/components/HowToPlayStepper";
import { deckRules, overview, teamRules } from "@/lib/rules";

export const metadata: Metadata = { title: "How to Play" };

const sections = [
  { id: "Overview", heading: "The Game" },
  { id: "DeckConstruction", heading: "Deck Construction" },
  { id: "CardDescription", heading: "Card Description" },
  { id: "HowToPlay", heading: "How to Play" },
  { id: "TeamRules", heading: "Team Rules" },
];

function Section({
  id,
  heading,
  intro,
  alt = false,
  children,
}: {
  id: string;
  heading: string;
  intro?: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={alt ? "bg-surface-alt" : undefined}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <h2 id={`${id}-heading`} className="font-tag text-3xl sm:text-4xl">
          {heading}
        </h2>
        {intro && <p className="mt-1 max-w-prose text-muted">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-12">
        <h1 className="font-tag text-4xl sm:text-5xl">How to Play</h1>
        <p className="mt-3 max-w-prose text-muted">Everything you need to build a deck and run the table.</p>
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-fg/20 px-3 py-1 text-sm hover:border-accent hover:text-accent">
              {s.heading}
            </a>
          ))}
        </nav>
      </div>

      {/* The Game */}
      <Section id="Overview" heading={overview.title}>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            {overview.body.map((p) => (
              <p key={p} className="max-w-prose leading-relaxed text-muted">
                {p}
              </p>
            ))}
            <dl className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {overview.facts.map((f) => (
                <div key={f.label} className="rounded-xl border border-fg/10 bg-surface p-3 text-center">
                  <dt className="text-xs font-bold uppercase tracking-[0.15em] text-muted">{f.label}</dt>
                  <dd className="mt-1 font-tag text-xl text-accent">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <BannerArt anchor="Overview" className="fade-edge aspect-[16/9] w-full" />
        </div>
      </Section>

      {/* Deck Construction */}
      <Section id="DeckConstruction" heading="Deck Construction" intro="What makes a deck legal." alt>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <BannerArt anchor="DeckConstruction" className="fade-edge aspect-[16/9] w-full md:order-2" />
          <div>
            <ol className="divide-y divide-fg/10 border-y border-fg/10">
              {deckRules.map((r) => (
                <li key={r.rule} className="flex items-start gap-4 py-4">
                  <span aria-hidden className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L19 7" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-bold text-fg">{r.rule}</p>
                    <p className="text-sm leading-relaxed text-muted">{r.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted">
              Every Starter Deck is legal right out of the box.{" "}
              <Link href="/Products#StarterDeck" className="font-semibold text-accent underline-offset-2 hover:underline">
                Get a Starter Deck »
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* Card Description */}
      <Section id="CardDescription" heading="Card Description" intro="Know your cards. Here's what every part of a card means.">
        <CardDiagram />
      </Section>

      {/* How to Play */}
      <Section id="HowToPlay" heading="How to Play" intro="Click Next » to move through each subject, then catch the video." alt>
        <HowToPlayStepper />
      </Section>

      {/* Team Rules */}
      <Section id="TeamRules" heading="Team Rules" intro="Run the table together.">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <BannerArt anchor="TeamRules" className="fade-edge aspect-[16/9] w-full" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {teamRules.map((r) => (
              <li key={r.title} className="rounded-xl border border-fg/10 bg-surface p-4">
                <p className="font-tag text-xl text-accent">{r.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
