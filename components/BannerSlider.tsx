"use client";

import Link from "next/link";
import BannerArt from "@/components/BannerArt";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Slide } from "@/lib/site";

/**
 * Full-width banner slider: one slide at a time, with arrows on either side to
 * slide left or right (wrapping at the ends). Touch users can also swipe, and
 * the left/right arrow keys work when the slider has focus. Used by any home
 * section with `display: "banner"` (announcements, about).
 */
export default function BannerSlider({
  label,
  itemLabel,
  slides,
  route,
}: {
  label: string;
  /** eyebrow above each title: "{itemLabel} n / total" */
  itemLabel: string;
  slides: Slide[];
  route: string;
}) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const swipeStart = useRef<number | null>(null);

  const go = (i: number) => setIndex(((i % count) + count) % count);
  const prev = () => go(index - 1);
  const next = () => go(index + 1);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === "touch") swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (dx > 50) prev();
    if (dx < -50) next();
  };

  // Below md the art stacks above the text, so the arrows center on the art
  // (full-width 16:9 => its middle is at (100vw - 2rem) * 9/32); from md up
  // they center on the whole slide.
  const arrow =
    "absolute top-[calc((100vw-2rem)*9/32)] z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-fg/70 text-xl text-canvas shadow-lg backdrop-blur transition-colors hover:bg-accent hover:text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate sm:h-12 sm:w-12 md:top-1/2";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="relative focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate"
    >
      <div className="relative">
        <div
          className="overflow-hidden"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipeStart.current = null)}
          style={{ touchAction: "pan-y" }}
        >
          <ul
            className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <li
                key={`${slide.anchor}-${i}`}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={i !== index}
                inert={i !== index}
                className="grid w-full shrink-0 md:grid-cols-2"
              >
                {/* Vector placeholder art; its edges fade into the section background */}
                <BannerArt
                  anchor={slide.anchor}
                  className="fade-edge aspect-[16/9] h-full w-full md:aspect-auto md:min-h-80"
                />

                <div className="flex flex-col justify-center gap-3 pb-2 pt-2 sm:px-16 md:py-8 md:pl-4 md:pr-16">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
                    {itemLabel} {i + 1} / {count}
                  </p>
                  <h3 className="font-tag text-3xl leading-tight text-fg sm:text-4xl">{slide.title}</h3>
                  <p className="max-w-prose leading-relaxed text-muted">{slide.body}</p>
                  <div className="pt-2">
                    <Link href={`${route}#${slide.anchor}`} className="btn-learn px-5 py-2.5">
                      Learn More <span aria-hidden>»</span>
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={prev}
          aria-label={`Previous slide in ${label}`}
          className={`${arrow} left-2 sm:-left-5`}
        >
          ‹
        </button>
        <button
          type="button"
          onClick={next}
          aria-label={`Next slide in ${label}`}
          className={`${arrow} right-2 sm:-right-5`}
        >
          ›
        </button>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-current={i === index ? "true" : undefined}
            aria-label={`Go to slide ${i + 1} in ${label}`}
            onClick={() => go(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-accent" : "w-2.5 bg-fg/20 hover:bg-fg/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
