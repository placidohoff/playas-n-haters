import Link from "next/link";
import type { SectionCta, Slide } from "@/lib/site";

/**
 * Home section shown as a list instead of cards (`display: "list"`): plain
 * numbered rows (not links), plus an optional call-to-action panel.
 * The panel sits beside the list from `lg` up and below it on smaller screens.
 * `align="end"` mirrors the desktop layout: panel left, list right, numbers on
 * the right edge of each row.
 */
export default function SectionList({
  label,
  slides,
  route,
  cta,
  align = "start",
}: {
  label: string;
  slides: Slide[];
  route: string;
  cta?: SectionCta;
  align?: "start" | "end";
}) {
  const end = align === "end";
  const grid = end ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]";

  return (
    <div className={cta ? `grid gap-8 lg:items-start ${grid}` : undefined}>
      <ol
        aria-label={label}
        className={`divide-y divide-fg/10 border-y border-fg/10 ${end ? "lg:order-2 lg:text-right" : ""}`}
      >
        {slides.map((slide, i) => (
          <li
            key={`${slide.anchor}-${i}`}
            className={`flex items-start gap-4 py-4 sm:gap-6 sm:py-5 ${end ? "lg:flex-row-reverse" : ""}`}
          >
            <span aria-hidden className="w-10 shrink-0 font-tag text-3xl leading-none text-accent sm:w-14 sm:text-4xl">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-lg font-bold text-fg">{slide.title}</span>
              <span className="text-sm leading-relaxed text-muted sm:text-base">{slide.body}</span>
            </span>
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
