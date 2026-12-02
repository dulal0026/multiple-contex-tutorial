"use client";

import Link from "next/link";
import CartItemCard from "@/components/CartItemCard";
import { useCart } from "@/contex/CartContext";

export default function CartPage() {
  const {
    items,
    totalQuantity,
    totalPrice,
    isLoading,
    clearCart,
  } = useCart();

  if (isLoading) {
    return <p className="p-10">Loading cart...</p>;
  }

  if (items.length === 0) {
    return (
      <main className="p-10 space-y-4">
        <h1 className="text-3xl font-bold">
          Shopping Cart
        </h1>

        <p>Your cart is empty.</p>

        <Link
          href="/products"
          className="text-blue-600 underline"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">
        Shopping Cart
      </h1>

      <div className="space-y-4">
        {items.map((item) => (
          <CartItemCard
            key={item.product.id}
            item={item}
          />
        ))}
      </div>

      <div
        className="rounded-xl border p-6 space-y-4
                   bg-white dark:bg-gray-900
                   dark:border-gray-700"
      >
        <h2 className="text-xl font-bold">
          Cart Summary
        </h2>

        <p>Total Quantity: {totalQuantity}</p>

        <p className="text-2xl font-bold">
          Total Price: ৳{totalPrice}
        </p>

        <button
          onClick={clearCart}
          className="rounded bg-red-600
                     px-4 py-2 text-white"
        >
          Clear Cart
        </button>
      </div>

      <Link
        href="/products"
        className="text-blue-600 dark:text-blue-400 underline"
      >
        Continue Shopping
      </Link>
    </main>
  );
}