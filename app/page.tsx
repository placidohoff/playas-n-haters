import Image from "next/image";
import Link from "next/link";
import splash from "@/public/images/splash.png";
import AnnouncementSlider from "@/components/AnnouncementSlider";
import KarenDialog from "@/components/KarenDialog";
import SlideCarousel from "@/components/SlideCarousel";
import SlideCard from "@/components/SlideCard";
import { homeSections } from "@/lib/site";

export default function Home() {
  return (
    <>
      <KarenDialog />

      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-black text-white">
        <Image
          src={splash}
          alt=""
          fill
          preload
          sizes="100vw"
          className="hero-fade -z-20 object-cover object-[45%_30%]"
        />
        {/* Darken the bottom/left so the copy reads over a busy image */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-black/10 md:bg-gradient-to-r md:from-black/90 md:via-black/50 md:to-transparent"
        />
        <div className="hero-rise mx-auto w-full max-w-6xl px-4 pb-12 pt-40 sm:pb-20">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">Starter decks out now</p>
          <h1 className="mt-3 max-w-xl font-tag text-5xl leading-[1.05] drop-shadow-lg sm:text-7xl">
            Playas<span className="text-amber-300">&amp;</span>Haters
          </h1>
          <p className="mt-4 max-w-md text-xl font-semibold sm:text-2xl">
            Stack your chains, your whip, your crew. Then watch somebody try to take it.
          </p>
          <p className="mt-3 max-w-md text-base text-white/80">
            The first urban social trading card game. Every flex invites a hater. Be the top Playa and eliminate the competition.  
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/Products#StarterDeck" className="btn-learn px-6 py-3">
              Get a Starter Deck
            </Link>
            <Link
              href="/Rules"
              className="inline-flex items-center rounded-full border border-white/60 px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-white hover:text-black"
            >
              Learn the Game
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

            {section.display === "banner" ? (
              <AnnouncementSlider label={section.heading} slides={section.slides} route={section.route} />
            ) : (
              <SlideCarousel label={section.heading}>
                {section.slides.map((slide, j) => (
                  <SlideCard key={`${slide.anchor}-${j}`} slide={slide} route={section.route} />
                ))}
              </SlideCarousel>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
