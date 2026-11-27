"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Swipeable slide track built on CSS scroll-snap. Touch users swipe; everyone
 * else gets prev/next buttons and dot indicators. Slides are passed in as
 * children so they can stay server-rendered.
 */
export default function SlideCarousel({ label, children }: { label: string; children: ReactNode[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const count = children.length;

  // Track which slide is most visible so the dots stay in sync with swipes.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setIndex(items.indexOf(entry.target as HTMLElement));
        }
      },
      { root: track, threshold: 0.6 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [count]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const target = track?.children[Math.max(0, Math.min(count - 1, i))] as HTMLElement | undefined;
    if (!track || !target) return;
    track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="relative">
      <ul
        ref={trackRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2"
      >
        {children.map((child, i) => (
          <li
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className="w-[78%] max-w-xs shrink-0 snap-center sm:w-[45%] lg:w-[30%]"
          >
            {child}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {children.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-current={i === index ? "true" : undefined}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-accent" : "w-2.5 bg-fg/20 hover:bg-fg/40"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous slide"
            className="grid h-10 w-10 place-items-center rounded-full border border-fg/30 text-lg text-fg hover:bg-fg hover:text-canvas disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-fg"
          >
            «
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === count - 1}
            aria-label="Next slide"
            className="grid h-10 w-10 place-items-center rounded-full border border-fg/30 text-lg text-fg hover:bg-fg hover:text-canvas disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-fg"
          >
            »
          </button>
        </div>
      </div>
    </div>
  );
}
