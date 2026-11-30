"use client";

import { useState, type FormEvent } from "react";

/**
 * Email sign-up for drops, tournaments and the Kickstarter launch.
 * Placeholder: nothing is sent anywhere yet. Hook `onSubmit` up to the mailing
 * list provider once one is chosen.
 */
export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  if (done) {
    return (
      <p role="status" className="rounded-xl border border-accent/40 bg-accent/10 p-3 text-sm text-fg">
        You&apos;re on the list. We&apos;ll hit you up before the next drop.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        className="min-w-0 flex-1 rounded-full border border-fg/20 bg-canvas px-4 py-2.5 text-sm text-fg placeholder:text-muted focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate"
      />
      <button type="submit" className="btn-learn justify-center px-5 py-2.5">
        Sign Up
      </button>
    </form>
  );
}
