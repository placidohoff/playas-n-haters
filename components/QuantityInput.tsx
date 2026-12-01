"use client";

import { useState } from "react";
import { MAX_QTY } from "@/lib/products";

/**
 * Quantity textbox with − / + buttons. Typing is allowed; the value is clamped
 * to 0..MAX_QTY (or min..MAX_QTY) when the box loses focus.
 */
export default function QuantityInput({
  id,
  value,
  onChange,
  label,
  min = 1,
}: {
  id: string;
  value: number;
  onChange: (n: number) => void;
  /** product name, for the button labels */
  label: string;
  min?: number;
}) {
  // What's in the box while typing; null means "show `value`".
  const [draft, setDraft] = useState<string | null>(null);
  const clamp = (n: number) => Math.max(min, Math.min(MAX_QTY, n));

  const commit = (text: string) => {
    const n = parseInt(text, 10);
    onChange(clamp(Number.isNaN(n) ? min : n));
    setDraft(null);
  };

  const btn =
    "grid h-11 w-11 place-items-center text-lg font-bold text-fg hover:bg-fg/5 disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div className="inline-flex items-center overflow-hidden rounded-full border border-fg/20 bg-canvas focus-within:border-accent">
      <button
        type="button"
        className={btn}
        aria-label={`Decrease quantity of ${label}`}
        disabled={value <= min}
        onClick={() => onChange(clamp(value - 1))}
      >
        −
      </button>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={draft ?? String(value)}
        onChange={(e) => {
          const text = e.target.value.replace(/\D/g, "").slice(0, 2);
          setDraft(text);
          const n = parseInt(text, 10);
          if (!Number.isNaN(n)) onChange(clamp(n));
        }}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit(e.currentTarget.value);
        }}
        className="h-11 w-12 bg-transparent text-center font-bold text-fg outline-none"
      />
      <button
        type="button"
        className={btn}
        aria-label={`Increase quantity of ${label}`}
        disabled={value >= MAX_QTY}
        onClick={() => onChange(clamp(value + 1))}
      >
        +
      </button>
    </div>
  );
}
