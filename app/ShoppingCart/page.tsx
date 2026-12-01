import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "Shopping Cart" };

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-tag text-4xl sm:text-5xl">Shopping Cart</h1>
      <CartView />
    </div>
  );
}
