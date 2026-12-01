"use client";

import Link from "next/link";
import BannerArt from "@/components/BannerArt";
import QuantityInput from "@/components/QuantityInput";
import { clearCart, removeFromCart, setQty, useCart } from "@/lib/cart";
import { formatPrice, productsById } from "@/lib/products";

/**
 * Shopping cart contents: one row per product with image, name, unit prices
 * (retail and member), editable quantity, remove and line total, then a summary
 * with the retail subtotal and what a member would pay. Checkout isn't wired up
 * yet, so the button is disabled with a "coming soon" note.
 */
export default function CartView() {
  const { lines, count, ready } = useCart();
  const rows = lines.flatMap((l) => {
    const product = productsById.get(l.id);
    return product ? [{ ...l, product }] : [];
  });

  if (!ready) {
    return <div aria-hidden className="mt-8 h-64 animate-pulse rounded-2xl bg-fg/5 motion-reduce:animate-none" />;
  }

  if (rows.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-fg/10 bg-surface p-8 text-center">
        <p className="font-tag text-3xl">Your cart is empty</p>
        <p className="mt-2 text-muted">Grab a starter deck and get in the game.</p>
        <Link href="/Products" className="btn-learn mt-6 px-6 py-3 text-base">
          Shop Products »
        </Link>
      </div>
    );
  }

  const retailTotal = rows.reduce((n, r) => n + r.product.retail * r.qty, 0);
  const memberTotal = rows.reduce((n, r) => n + r.product.member * r.qty, 0);
  const hasPreorder = rows.some((r) => r.product.preorder);

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-start">
      <div>
        <ul className="divide-y divide-fg/10 border-y border-fg/10">
          {rows.map(({ id, qty, product }) => (
            <li key={id} className="grid grid-cols-[6rem_1fr] gap-4 py-5 sm:grid-cols-[9rem_1fr_auto] sm:items-center">
              <Link href={`/Products#${id}`} tabIndex={-1} aria-hidden>
                <BannerArt anchor={id} className="fade-edge aspect-[16/9] w-full" />
              </Link>

              <div className="flex flex-col gap-1">
                <Link href={`/Products#${id}`} className="font-bold text-fg hover:text-accent">
                  {product.name}
                </Link>
                {product.preorder && (
                  <span className="w-fit rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-on-accent">
                    Pre-order · ships on release
                  </span>
                )}
                <p className="text-sm text-muted">
                  {formatPrice(product.retail)} each ·{" "}
                  <span className="text-accent">member {formatPrice(product.member)}</span>
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3 sm:hidden">
                  <QuantityInput id={`cart-qty-m-${id}`} value={qty} onChange={(n) => setQty(id, n)} label={product.name} />
                  <button type="button" onClick={() => removeFromCart(id)} className="text-sm font-semibold text-muted underline-offset-2 hover:text-accent hover:underline">
                    Remove
                  </button>
                  <span className="ml-auto font-bold">{formatPrice(product.retail * qty)}</span>
                </div>
              </div>

              <div className="hidden items-center gap-4 sm:flex">
                <QuantityInput id={`cart-qty-${id}`} value={qty} onChange={(n) => setQty(id, n)} label={product.name} />
                <span className="w-24 text-right font-bold">{formatPrice(product.retail * qty)}</span>
                <button
                  type="button"
                  onClick={() => removeFromCart(id)}
                  aria-label={`Remove ${product.name} from cart`}
                  className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-fg/5 hover:text-accent"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm">
          <Link href="/Products" className="font-semibold text-accent underline-offset-2 hover:underline">
            « Keep shopping
          </Link>
          <button type="button" onClick={clearCart} className="font-semibold text-muted underline-offset-2 hover:text-accent hover:underline">
            Empty cart
          </button>
        </div>
      </div>

      <aside aria-labelledby="cart-summary" className="rounded-2xl border border-fg/10 bg-surface p-6">
        <h2 id="cart-summary" className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
          Order Summary
        </h2>
        <dl className="mt-4 flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">
              Items ({count})
            </dt>
            <dd className="font-semibold">{formatPrice(retailTotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Shipping</dt>
            <dd className="text-muted">Calculated at checkout</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-fg/10 pt-3 text-base">
            <dt className="font-bold">Subtotal</dt>
            <dd className="text-xl font-black">{formatPrice(retailTotal)}</dd>
          </div>
          <div className="flex justify-between text-accent">
            <dt className="font-semibold">Member subtotal</dt>
            <dd className="font-bold">{formatPrice(memberTotal)}</dd>
          </div>
        </dl>
        {retailTotal > memberTotal && (
          <p className="mt-3 rounded-xl bg-accent/10 p-3 text-sm">
            Members save {formatPrice(retailTotal - memberTotal)} on this order.{" "}
            <Link href="/Members#Join" className="font-semibold text-accent underline-offset-2 hover:underline">
              Join »
            </Link>
          </p>
        )}
        {hasPreorder && (
          <p className="mt-3 text-xs text-muted">Pre-order items ship on release day, separately from the rest of your order.</p>
        )}
        <button type="button" disabled className="btn-learn mt-5 w-full justify-center px-6 py-3 text-base disabled:cursor-not-allowed disabled:opacity-50">
          Checkout
        </button>
        <p className="mt-2 text-center text-xs text-muted">Online checkout is coming soon.</p>
      </aside>
    </div>
  );
}
