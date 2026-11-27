"use client";

/**
 * Inline <script> that runs during HTML parsing (before first paint) on full
 * page loads. Rendered as text/plain on the client so React doesn't warn about
 * script tags or re-run it; suppressHydrationWarning covers the type mismatch.
 * Pattern from node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
