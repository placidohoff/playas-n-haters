import type { Metadata } from "next";
import Link from "next/link";
import ProductSection from "@/components/ProductSection";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Products" };

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-tag text-4xl sm:text-5xl">Products</h1>
      <p className="mt-3 max-w-prose text-muted">
        Decks, boxes, sleeves and booster pre-orders. Members pay the member price on everything.{" "}
        <Link href="/Members#Join" className="font-semibold text-accent underline-offset-2 hover:underline">
          Become a member »
        </Link>
      </p>

      <nav aria-label="Products on this page" className="mt-6 flex flex-wrap gap-2">
        {products.map((p) => (
          <a
            key={p.id}
            href={`#${p.id}`}
            className="rounded-full border border-fg/20 px-3 py-1 text-sm hover:border-accent hover:text-accent"
          >
            {p.name}
            {p.preorder && <span className="ml-1 text-xs font-bold uppercase text-accent">· Pre-order</span>}
          </a>
        ))}
      </nav>

      <div className="mt-10 flex flex-col divide-y divide-fg/10">
        {products.map((p, i) => (
          <div key={p.id} className="py-10 first:pt-0 sm:py-14">
            <ProductSection product={p} flip={i % 2 === 1} />
          </div>
        ))}
      </div>
    </div>
  );
}
