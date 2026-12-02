"use client"

import { createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode
 } from "react"

 import type { Product } from "@/types/Product"
 import type { CartItem } from "@/types/cart"

 interface CartContextType {
    items: CartItem[];
    isLoading: boolean;
    totalQuantity: number;
    totalPrice: number;
    addToCart: (product: Product) => void;
    removeFromCart:(productId: number) => void;
    increaseQuantity:(productId: number) => void;
    decreaseQuantity:(productId: number) => void;
    clearCart:() => void;
 }

 const CartContext = 
 createContext<CartContextType | undefined>(
    undefined
)

export function CartProvider({
    children
}: {
    children: ReactNode
}) {
    const [items, setItems] = useState<CartItem[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        try {
            const savedCart = localStorage.getItem("cart");
        if (savedCart) {
             const parsedCart = JSON.parse(savedCart);

            if (Array.isArray(parsedCart)) {
                setItems(parsedCart);
            }
      }

        } catch {
            console.error("Failed to restore cart");
        } finally {
            setIsLoading(false);
        }
    }, [])

    useEffect(() => {
        if (isLoading) {
            return
        }
        localStorage.setItem(
            "cart",
            JSON.stringify(items)
        )

    },[items, isLoading])

      // Add product
  const addToCart = (product: Product) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...prevItems,
        {
          product,
          quantity: 1,
        },
      ];
    });
  };

  // Remove product
  const removeFromCart = (productId: number) => {
    setItems((prevItems) =>
      prevItems.filter(
        (item) => item.product.id !== productId
      )
    );
  };

  // Increase quantity
  const increaseQuantity = (productId: number) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (productId: number) => {
    setItems((prevItems) =>
      prevItems
        .map((item) =>
          item.product.id === productId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear cart
  const clearCart = () => {
    setItems([]);
  };

  // Derived state
  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider 
    value={{
        items,
        isLoading,
        totalQuantity,
        totalPrice,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart
    }}>
        {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error(
      "useCart must be used within CartProvider"
    );
  }

  return context;
}