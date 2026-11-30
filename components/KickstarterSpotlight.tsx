import Link from "next/link";
import BannerArt from "@/components/BannerArt";
import { kickstarter, type Slide } from "@/lib/site";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const statusLabel = {
  upcoming: "Launching soon",
  live: "Live now",
  funded: "Funded — thank you!",
} as const;

/**
 * News section "spotlight": the first slide (the Kickstarter for the online
 * version) is featured as a big callout with the campaign goal, progress and
 * reward tiers. Any remaining slides are listed underneath as smaller items.
 */
export default function KickstarterSpotlight({ slides, route }: { slides: Slide[]; route: string }) {
  const [featured, ...rest] = slides;
  const { status, goal, pledged, backers, tiers } = kickstarter;
  const percent = Math.min(100, Math.round((pledged / goal) * 100));
  const external = kickstarter.url.startsWith("http");

  return (
    <div className="flex flex-col gap-8">
      <article
        aria-labelledby="kickstarter-title"
        className="relative overflow-hidden rounded-2xl border-2 border-accent/60 bg-surface shadow-xl shadow-accent/10"
      >
        {/* accent wash behind everything so the callout stands apart from the section */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-slate/15" />

        <div className="relative grid lg:grid-cols-[5fr_6fr] lg:items-center">
          <BannerArt
            anchor={featured.anchor}
            className="fade-edge mx-auto aspect-[16/9] w-full max-w-2xl"
          />

          <div className="flex flex-col gap-4 p-5 pt-0 sm:p-8 sm:pt-0 lg:pl-2 lg:pt-8">
            <p className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]">
              <span className="rounded-full bg-accent px-3 py-1 text-on-accent">Kickstarter</span>
              <span className="inline-flex items-center gap-1.5 text-accent">
                <span aria-hidden className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                {statusLabel[status]}
              </span>
            </p>

            <h3 id="kickstarter-title" className="text-balance font-tag text-3xl leading-tight text-fg sm:text-4xl lg:text-5xl">
              {featured.title}
            </h3>
            <p className="max-w-prose leading-relaxed text-muted">{featured.body}</p>

            {/* Progress */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
                <p>
                  <span className="text-2xl font-black text-fg">{usd(pledged)}</span>{" "}
                  <span className="text-muted">pledged of {usd(goal)} goal</span>
                </p>
                <p className="text-muted">
                  {status === "upcoming" ? kickstarter.launchLabel : `${backers.toLocaleString("en-US")} backers`}
                </p>
              </div>
              <div
                role="progressbar"
                aria-label="Kickstarter funding"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                aria-valuetext={`${usd(pledged)} of ${usd(goal)} (${percent}%)`}
                className="mt-2 h-3 overflow-hidden rounded-full bg-fg/10"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-amber-400"
                  style={{ width: `${Math.max(percent, 2)}%` }}
                />
              </div>
            </div>

            {/* Reward tiers */}
            <ul className="grid gap-2 sm:grid-cols-3">
              {tiers.map((t) => (
                <li key={t.name} className="rounded-xl border border-fg/10 bg-canvas/70 p-3">
                  <p className="font-tag text-2xl text-accent">{usd(t.pledge)}</p>
                  <p className="text-sm font-bold text-fg">{t.name}</p>
                  <p className="mt-1 text-xs leading-snug text-muted">{t.perk}</p>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={kickstarter.url}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="btn-learn px-6 py-3 text-base"
              >
                {status === "upcoming" ? "Get notified at launch" : "Back the Kickstarter"} <span aria-hidden>»</span>
              </Link>
              <Link
                href={`${route}#${featured.anchor}`}
                className="inline-flex items-center rounded-full border border-fg/25 px-5 py-2.5 text-sm font-semibold hover:border-accent hover:text-accent"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </article>

      {rest.length > 0 && (
        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-muted">Also in News</h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {rest.map((slide, i) => (
              <li key={`${slide.anchor}-${i}`}>
                <Link
                  href={`${route}#${slide.anchor}`}
                  className="group flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-fg/5"
                >
                  <BannerArt anchor={slide.anchor} className="fade-edge aspect-[16/9] w-32 shrink-0 sm:w-40" />
                  <span className="flex flex-col gap-1">
                    <span className="font-bold text-fg group-hover:text-accent">{slide.title}</span>
                    <span className="text-sm leading-snug text-muted">{slide.body}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
