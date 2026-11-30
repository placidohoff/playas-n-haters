import Link from "next/link";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import SocialIcon from "./SocialIcon";
import { footerColumns, legalLinks, socialLinks } from "@/lib/site";

const heading = "mb-3 text-xs font-bold uppercase tracking-[0.2em] text-muted";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-fg/10 bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.2fr_2.2fr_1.3fr] lg:gap-10">
        {/* Brand + social */}
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            The first urban social trading card game. Stack your flex, watch for haters.
          </p>
          <div>
            <h2 className={heading}>Follow Us</h2>
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.href}
                    aria-label={`Playas & Haters on ${s.label}`}
                    title={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-fg/20 text-fg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate"
                  >
                    <SocialIcon platform={s.platform} className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Site links */}
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h2 className={heading}>{col.heading}</h2>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-fg hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Newsletter */}
        <div>
          <h2 className={heading}>Get the Drop</h2>
          <p className="mb-3 text-sm leading-relaxed text-muted">
            New boosters, tournament dates and the Kickstarter launch, straight to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-fg/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Playas &amp; Haters. All rights reserved.{" "}
            <span className="whitespace-nowrap">Parental advisory: contains mature themes.</span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="#top" className="hover:text-accent">
                Back to top <span aria-hidden>↑</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
