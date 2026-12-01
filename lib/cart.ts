"use client";

import { useSyncExternalStore } from "react";
import { MAX_QTY, productsById } from "./products";

/**
 * Site-wide shopping cart, saved in localStorage so it survives a refresh and
 * stays in sync across tabs. Components read it with `useCart()`; there is no
 * provider to wrap. The server (and the first client render) sees an empty
 * cart, then React swaps in the saved one, so there is no hydration mismatch.
 */

export type CartLine = { id: string; qty: number };

const KEY = "pnh-cart";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let cache: CartLine[] | null = null;

const clamp = (n: number) => Math.max(0, Math.min(MAX_QTY, Math.floor(n)));

function read(): CartLine[] {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(raw)
      ? raw
          .filter((l): l is CartLine => productsById.has(l?.id) && Number.isFinite(l?.qty))
          .map((l) => ({ id: l.id, qty: clamp(l.qty) }))
          .filter((l) => l.qty > 0)
      : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(lines: CartLine[]) {
  cache = lines;
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    // storage full or blocked: the cart still works for this page view
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Add `qty` of a product (merges with an existing line, capped at MAX_QTY). */
export function addToCart(id: string, qty: number) {
  const lines = read();
  const existing = lines.find((l) => l.id === id);
  write(
    existing
      ? lines.map((l) => (l.id === id ? { ...l, qty: clamp(l.qty + qty) } : l))
      : [...lines, { id, qty: clamp(qty) }].filter((l) => l.qty > 0),
  );
}

/** Set a line's quantity; 0 removes it. */
export function setQty(id: string, qty: number) {
  const q = clamp(qty);
  write(q === 0 ? read().filter((l) => l.id !== id) : read().map((l) => (l.id === id ? { ...l, qty: q } : l)));
}

export function removeFromCart(id: string) {
  write(read().filter((l) => l.id !== id));
}

export function clearCart() {
  write(EMPTY);
}

const noop = () => () => {};

/**
 * `lines` and `count` are the cart; `ready` is false during the server render
 * and hydration (when the cart always reads as empty) and true after, so a
 * page can avoid flashing "your cart is empty" before the saved cart loads.
 */
export function useCart() {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  return { lines, count, ready };
}
