import Logo from "./Logo";
import { socialLinks } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-fg/10 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <div>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-muted">Follow Us</h2>
          <ul className="flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="inline-block rounded-full border border-fg/20 px-3 py-1.5 text-sm text-fg hover:border-accent hover:bg-accent hover:text-on-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-fg/10 px-4 py-4 text-center text-xs text-muted">
        © 2026 Playas &amp; Haters. All rights reserved.
      </p>
    </footer>
  );
}
