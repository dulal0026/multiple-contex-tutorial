"use client";

import Link from "next/link";
import { useCart } from "@/contex/CartContext";

export default function CartBadge() {
  const { totalQuantity, isLoading } = useCart();

  return (
    <Link
      href="/cart"
      className="flex items-center gap-2"
    >
      <span>🛒 Cart</span>

      {!isLoading && totalQuantity > 0 && (
        <span
          className="rounded-full bg-red-600
                     px-2 py-1 text-xs text-white"
        >
          {totalQuantity}
        </span>
      )}
    </Link>
  );
}