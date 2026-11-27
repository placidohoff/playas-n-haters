import Link from "next/link";

/** Wordmark: small split tile (nod to the card back) + graffiti script. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2 ${className}`} aria-label="Playas & Haters home">
      <span aria-hidden className="h-8 w-6 rounded-sm bg-[linear-gradient(90deg,var(--fg)_50%,var(--surface)_50%)] ring-1 ring-fg/30" />
      <span className="font-tag text-xl leading-none tracking-wide text-fg sm:text-2xl">
        Playas<span className="text-accent">&amp;</span>Haters
      </span>
    </Link>
  );
}
