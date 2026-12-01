"use client";

import { useState, type KeyboardEvent } from "react";
import { steps } from "@/lib/rules";
import { socialLinks } from "@/lib/site";

const VIDEO_TITLE = "Video Tutorial";
const youtube = socialLinks.find((s) => s.platform === "youtube");

/**
 * How to Play: one learning subject at a time. Next (») / Back («) move
 * through the subjects, the list on the left (a progress bar on phones) jumps
 * straight to one, and the arrow keys work when the stepper has focus. The
 * last stop is the video tutorial, a placeholder until the YouTube videos are
 * recorded.
 */
export default function HowToPlayStepper() {
  const total = steps.length + 1; // + video
  const [index, setIndex] = useState(0);
  const isVideo = index === steps.length;
  const step = steps[index];

  const go = (i: number) => setIndex(Math.max(0, Math.min(total - 1, i)));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  const titles = [...steps.map((s) => s.title), VIDEO_TITLE];
  const arrowBtn =
    "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div
      role="region"
      aria-roledescription="stepper"
      aria-label="How to Play"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="overflow-hidden rounded-2xl border border-fg/10 bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate md:grid md:grid-cols-[14rem_1fr]"
    >
      {/* Subject list (md+) */}
      <ol className="hidden border-r border-fg/10 p-3 md:block">
        {titles.map((t, i) => (
          <li key={t}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === index ? "step" : undefined}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-muted transition-colors hover:bg-fg/5 hover:text-fg aria-[current=step]:bg-accent aria-[current=step]:text-on-accent"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-current text-xs">
                {i < steps.length ? i + 1 : "▶"}
              </span>
              {t}
            </button>
          </li>
        ))}
      </ol>

      <div className="flex flex-col p-5 sm:p-8">
        {/* Progress (phones) */}
        <div className="mb-5 md:hidden">
          <div className="h-1.5 overflow-hidden rounded-full bg-fg/10">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
        </div>

        <div aria-live="polite" className="min-h-64 flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            {isVideo ? "Finale" : `Step ${index + 1} of ${steps.length}`}
          </p>
          <h3 className="mt-2 font-tag text-3xl leading-tight sm:text-4xl">{isVideo ? VIDEO_TITLE : step.title}</h3>

          {isVideo ? (
            <div className="mt-5">
              {/* Placeholder until the tutorial is recorded and on YouTube */}
              <div className="relative grid aspect-video place-items-center overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_40%,#5a6b85,#1f1e22)] text-center text-white">
                <div className="flex flex-col items-center gap-3 p-6">
                  <span aria-hidden className="grid h-16 w-16 place-items-center rounded-full bg-white/15 ring-2 ring-white/70">
                    <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor">
                      <path d="M8 5v14l11-7L8 5Z" />
                    </svg>
                  </span>
                  <p className="font-tag text-2xl sm:text-3xl">Coming soon</p>
                  <p className="max-w-sm text-sm text-white/85">
                    A video series on our YouTube channel, taught by players your age. Check back once the channel is live.
                  </p>
                </div>
              </div>
              {youtube && (
                <a
                  href={youtube.href}
                  className="mt-4 inline-flex text-sm font-semibold text-accent underline-offset-2 hover:underline"
                >
                  Follow us on YouTube »
                </a>
              )}
            </div>
          ) : (
            <>
              <p className="mt-4 max-w-prose leading-relaxed text-muted">{step.body}</p>
              {step.tip && (
                <p className="mt-4 max-w-prose rounded-xl border-l-4 border-accent bg-accent/10 px-4 py-3 text-sm text-fg">
                  <span className="font-bold">Tip: </span>
                  {step.tip}
                </p>
              )}
            </>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-fg/10 pt-5">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className={`${arrowBtn} border border-fg/20 text-fg hover:border-accent hover:text-accent`}
          >
            <span aria-hidden>«</span> Back
          </button>
          <span className="text-xs font-semibold text-muted">
            {index + 1} / {total}
          </span>
          {index < total - 1 ? (
            <button type="button" onClick={() => go(index + 1)} className={`${arrowBtn} bg-accent text-on-accent hover:bg-accent-strong`}>
              {index === total - 2 ? "Watch" : "Next"} <span aria-hidden>»</span>
            </button>
          ) : (
            <button type="button" onClick={() => go(0)} className={`${arrowBtn} border border-fg/20 text-fg hover:border-accent hover:text-accent`}>
              Start over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
