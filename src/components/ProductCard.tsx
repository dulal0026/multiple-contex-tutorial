"use client";

import type { Product } from "@/types/Product";
import { useCart } from "@/contex/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const { addToCart, isLoading } = useCart();

  return (
    <div
      className="rounded-xl border p-5 space-y-4
                 bg-white dark:bg-gray-900
                 dark:border-gray-700"
    >
      <div
        className="flex h-32 items-center
                   justify-center rounded-lg
                   bg-green-100 text-5xl
                   dark:bg-green-950"
      >
        {product.name}
      </div>

      <p className="text-gray-500 dark:text-gray-400">
        {product.description}
      </p>

      <p className="text-xl font-bold">
        BDT.{product.price}
      </p>

      <button
        disabled={isLoading}
        onClick={() => addToCart(product)}
        className="w-full rounded-lg bg-green-600
                   px-4 py-2 text-white
                   hover:bg-green-700
                   disabled:opacity-50"
      >
        Add to Cart
      </button>
    </div>
  );
}