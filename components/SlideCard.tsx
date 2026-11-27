import Link from "next/link";
import type { Slide } from "@/lib/site";

/** A single carousel slide: image area, title, summary and a "Learn More" deep link. */
export default function SlideCard({ slide, route }: { slide: Slide; route: string }) {
  return (
    <article className="group flex h-full flex-col">
      {/* Image placeholder — replace with real artwork */}
      <div aria-hidden className="aspect-[16/10] rounded-xl bg-fg/[0.06] transition-colors group-hover:bg-fg/10" />

      <div className="flex flex-1 flex-col gap-2 pt-4">
        <h3 className="text-lg font-bold text-fg">{slide.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{slide.body}</p>
        <div className="mt-auto pt-3">
          <Link href={`${route}#${slide.anchor}`} className="btn-learn">
            Learn More <span aria-hidden>»</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
