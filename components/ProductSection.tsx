"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import BannerArt from "@/components/BannerArt";
import QuantityInput from "@/components/QuantityInput";
import { addToCart } from "@/lib/cart";
import { cartHref } from "@/lib/site";
import { formatPrice, type Product } from "@/lib/products";

/**
 * One product on /Products: image, name, short description, retail and member
 * prices, a quantity box and Add to Cart. The section's `id` is the product id,
 * so /Products#StarterDeck lands here.
 */
export default function ProductSection({ product, flip = false }: { product: Product; flip?: boolean }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const onAdd = () => {
    if (qty < 1) return;
    addToCart(product.id, qty);
    setAdded(qty);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(null), 4000);
  };

  const savings = product.retail - product.member;
  const titleId = `${product.id}-title`;
  const qtyId = `${product.id}-qty`;

  return (
    <section id={product.id} aria-labelledby={titleId} className="scroll-mt-20">
      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
        <BannerArt
          anchor={product.id}
          className={`fade-edge aspect-[16/9] w-full ${flip ? "md:order-2" : ""}`}
        />

        <div className="flex flex-col gap-4">
          <div>
            {product.preorder && (
              <p className="mb-2 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-on-accent">
                Pre-order
              </p>
            )}
            <h2 id={titleId} className="font-tag text-3xl leading-tight sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-1 font-semibold text-fg">{product.tagline}</p>
          </div>

          <p className="leading-relaxed text-muted">{product.description}</p>

          <ul className="flex flex-wrap gap-2 text-xs">
            {product.contents.map((c) => (
              <li key={c} className="rounded-full border border-fg/15 px-3 py-1 text-muted">
                {c}
              </li>
            ))}
          </ul>

          {/* Prices */}
          <dl className="flex flex-wrap items-end gap-x-8 gap-y-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Retail</dt>
              <dd className="text-2xl font-black text-fg">{formatPrice(product.retail)}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Member</dt>
              <dd className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-accent">{formatPrice(product.member)}</span>
                {savings > 0 && <span className="text-xs font-semibold text-muted">save {formatPrice(savings)}</span>}
              </dd>
            </div>
          </dl>

          {/* Quantity + Add to Cart */}
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor={qtyId} className="mb-1 block text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Quantity
              </label>
              <QuantityInput id={qtyId} value={qty} onChange={setQty} label={product.name} />
            </div>
            <button type="button" onClick={onAdd} disabled={qty < 1} className="btn-learn px-6 py-3 text-base disabled:opacity-50">
              {product.preorder ? "Pre-order" : "Add to Cart"}
            </button>
          </div>

          <p role="status" aria-live="polite" className="min-h-6 text-sm">
            {added !== null && (
              <>
                <span className="font-semibold text-fg">
                  Added {added} × {product.name}
                  {product.preorder ? " (pre-order)" : ""}.
                </span>{" "}
                <Link href={cartHref} className="font-semibold text-accent underline-offset-2 hover:underline">
                  View cart »
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
