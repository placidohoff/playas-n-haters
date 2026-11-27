/**
 * Temporary page shell so every nav link and "Learn More" anchor has a real
 * target. Each section gets an `id` matching the anchors used on the home page.
 */
export default function PlaceholderPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { id: string; heading: string }[];
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-tag text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-3 text-muted">{intro}</p>

      {sections.length > 0 && (
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-fg/20 px-3 py-1 text-sm hover:border-accent">
              {s.heading}
            </a>
          ))}
        </nav>
      )}

      <div className="mt-10 flex flex-col gap-6">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="rounded-xl border border-fg/10 bg-surface p-6">
            <h2 className="text-xl font-bold">{s.heading}</h2>
            <p className="mt-2 min-h-24 text-muted">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Content for this section is coming soon.
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
