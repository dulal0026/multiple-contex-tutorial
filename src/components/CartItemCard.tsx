"use client";

import type { CartItem } from "@/types/cart";
import { useCart } from "@/contex/CartContext";

interface CartItemCardProps {
  item: CartItem;
}

export default function CartItemCard({
  item,
}: CartItemCardProps) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const { product, quantity } = item;

  return (
    <div
      className="rounded-xl border p-5 space-y-4
                 bg-white dark:bg-gray-900
                 dark:border-gray-700"
    >
      <div className="flex justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">
            {product.name}
          </h2>

          <p>Unit Price: ৳{product.price}</p>
        </div>

        <button
          onClick={() => removeFromCart(product.id)}
          className="text-red-600 dark:text-red-400"
        >
          Remove
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button
          aria-label="Decrease quantity"
          onClick={() => decreaseQuantity(product.id)}
          className="rounded border px-3 py-1"
        >
          -
        </button>

        <span>{quantity}</span>

        <button
          aria-label="Increase quantity"
          onClick={() => increaseQuantity(product.id)}
          className="rounded border px-3 py-1"
        >
          +
        </button>
      </div>

      <p className="font-bold">
        Subtotal: ৳{product.price * quantity}
      </p>
    </div>
  );
}