import Link from "next/link";
import type { SectionCta, Slide } from "@/lib/site";

/**
 * Home section shown as a list instead of cards (`display: "list"`): numbered
 * rows that each link to their anchor, plus an optional call-to-action panel.
 * The panel sits beside the list from `lg` up and below it on smaller screens.
 */
export default function SectionList({
  label,
  slides,
  route,
  cta,
}: {
  label: string;
  slides: Slide[];
  route: string;
  cta?: SectionCta;
}) {
  return (
    <div className={cta ? "grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-start" : undefined}>
      <ol aria-label={label} className="divide-y divide-fg/10 border-y border-fg/10">
        {slides.map((slide, i) => (
          <li key={`${slide.anchor}-${i}`}>
            <Link
              href={`${route}#${slide.anchor}`}
              className="group flex items-start gap-4 py-4 transition-colors hover:bg-fg/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate sm:gap-6 sm:py-5"
            >
              <span aria-hidden className="w-10 shrink-0 font-tag text-3xl leading-none text-accent sm:w-14 sm:text-4xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex flex-1 flex-col gap-1">
                <span className="text-lg font-bold text-fg group-hover:text-accent">{slide.title}</span>
                <span className="text-sm leading-relaxed text-muted sm:text-base">{slide.body}</span>
              </span>
              <span
                aria-hidden
                className="self-center pr-1 text-xl text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
              >
                »
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {cta && (
        <aside
          aria-labelledby={`${cta.anchor}-cta-title`}
          className="relative overflow-hidden rounded-2xl border-2 border-accent/60 bg-surface p-6 shadow-xl shadow-accent/10 sm:p-8"
        >
          <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-slate/15" />
          <div className="relative flex flex-col gap-3">
            <h3 id={`${cta.anchor}-cta-title`} className="text-balance font-tag text-3xl leading-tight text-fg sm:text-4xl">
              {cta.title}
            </h3>
            <p className="leading-relaxed text-muted">{cta.body}</p>
            {cta.note && <p className="text-sm font-bold uppercase tracking-wide text-fg">{cta.note}</p>}
            <div className="pt-2">
              <Link href={`${route}#${cta.anchor}`} className="btn-learn px-6 py-3 text-base">
                {cta.label} <span aria-hidden>»</span>
              </Link>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
