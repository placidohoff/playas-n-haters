import Link from "next/link";
import KarenDialog from "@/components/KarenDialog";
import SlideCarousel from "@/components/SlideCarousel";
import SlideCard from "@/components/SlideCard";
import { homeSections } from "@/lib/site";

export default function Home() {
  return (
    <>
      <KarenDialog />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-fg/10">
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-1/3 bg-surface-alt md:block" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Starter decks out now</p>
          <h1 className="mt-3 max-w-xl font-tag text-5xl leading-[1.05] sm:text-6xl">
            Playas<span className="text-accent">&amp;</span>Haters
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted">
            The first Urban Social Trading Card Game. Collect jewelry, rides, gear, homeys and honeys — and hate on
            the competition.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/Products#StarterDeck" className="btn-learn px-6 py-3">
              Shop Starter Decks
            </Link>
            <Link
              href="/Rules"
              className="inline-flex items-center rounded-full border border-fg/40 px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-fg hover:text-canvas"
            >
              How to Play
            </Link>
          </div>
        </div>
      </section>

      {homeSections.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={i % 2 === 1 ? "bg-surface-alt" : undefined}
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 id={`${section.id}-heading`} className="font-tag text-3xl sm:text-4xl">
                  {section.heading}
                </h2>
                <p className="mt-1 text-muted">{section.blurb}</p>
              </div>
              <Link href={section.route} className="text-sm font-bold uppercase tracking-wide text-accent hover:text-fg">
                See all »
              </Link>
            </div>

            <SlideCarousel label={section.heading}>
              {section.slides.map((slide, j) => (
                <SlideCard key={`${slide.anchor}-${j}`} slide={slide} route={section.route} />
              ))}
            </SlideCarousel>
          </div>
        </section>
      ))}
    </>
  );
}
