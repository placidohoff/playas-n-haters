"use client";

import { useEffect, useRef } from "react";

const STORAGE_KEY = "pnh-karen-seen";

/** CSS stand-in for the "Parental Advisory: Explicit Content" label. */
function ParentalAdvisory() {
  return (
    <div className="mx-auto w-40 border-4 border-white bg-black ring-2 ring-black text-center font-sans font-black uppercase leading-none text-white">
      <div className="px-1 pt-1.5 text-[19px] tracking-tight">Parental</div>
      <div className="bg-white py-1 text-[22px] tracking-tighter text-black">Advisory</div>
      <div className="px-1 pb-1.5 pt-1 text-[11px] tracking-wide">Explicit Content</div>
    </div>
  );
}

/**
 * Shown once per browser on first visit. Uses the native <dialog> element
 * for focus trapping / Esc handling.
 */
export default function KarenDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // storage blocked — just show the dialog
    }
    if (!seen) ref.current?.showModal();
  }, []);

  const close = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    ref.current?.close();
  };

  return (
    <dialog
      ref={ref}
      onClose={close}
      aria-labelledby="karen-title"
      className="m-auto w-[min(22rem,calc(100vw-2rem))] rounded-2xl bg-surface p-6 text-fg shadow-2xl ring-1 ring-fg/20 backdrop:bg-black/50"
    >
      <ParentalAdvisory />

      {/* Placeholder for the real "Karen" card image (drop it in public/ and use next/image) */}
      <div className="mx-auto mt-5 grid aspect-[5/7] w-44 place-items-center rounded-lg border-2 border-dashed border-fg/30 text-sm text-muted">
        Karen card image
      </div>

      <h2 id="karen-title" className="mt-5 text-center font-tag text-xl">
        Heads up, this game talks back.
      </h2>
      <p className="mt-2 text-center text-sm text-muted">
        Playas &amp; Haters contains mature themes and language. Lorem ipsum dolor sit amet.
      </p>
      <button type="button" onClick={close} className="btn-learn mt-5 w-full justify-center" autoFocus>
        I can handle it
      </button>
    </dialog>
  );
}
