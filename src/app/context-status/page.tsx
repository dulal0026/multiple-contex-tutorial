"use client"

import { useTheme } from "@/contex/ThemeContext"
import { useAuth } from "@/contex/AuthContex"
import { useCart } from "@/contex/CartContext"
import { useCounter } from "@/contex/CounterContex"

export default function ContextStatusPage() {
    const { theme, toggleTheme} = useTheme()

    const { user,
         isAuthenticated,
          isLoading: authLoading } = useAuth()

          const { totalQuantity,
            totalPrice,
            clearCart,
            isLoading: cartLoading
          } = useCart()

    const { count, increment, decrement, reset } = useCounter()

    return (
        <main className="p-6 space-y-6">
            <h1 className="text-3xl font-bold">
                Context Status
            </h1>
            <div className="grid gap-6 md:grid-cols-2">
                {/* Theme Context */}
                <section className="rounded-xl border p-6 space-y-3">
                    <h2 className="text-xl font-bold">
                        Theme Context
                    </h2>
                    <p>
                        Current Theme: {theme}
                    </p>

                    <button 
                    onClick={toggleTheme}
                    className="rounded bg-blue-600 px-4 py-2 text-white">
                        Toggle Theme
                    </button>
                </section >
                {/* Authenticaton Context */}

                <section className="rounded-xl border p-6 space-y-3">
                    <h2 className="text-xl font-bold">
                        Authentication Context
                    </h2>

                    {
                        authLoading ? 
                        <p> Loading...</p> 
                        : (
                            <>
                            <p>Authenticated : {String(isAuthenticated)}</p>
                            <p>User: {user?.name ?? "Guest"}</p>
                            <p>Role: {user?.role ?? "None"}</p>
                            </>
                        )
                    }
                </section>

                {/* Cart Context */}
                <section className="rounded-xl border p-6 space-y-3">
                    <h2 className="text-xl font-bold">
                        Cart Context
                    </h2>
                    <p>Total Quantity: {totalQuantity} </p>
                    <p>Total Price: {totalPrice}</p>

                    <button
                    onClick={clearCart}
                    disabled={cartLoading}
                    className="rounded bg-red-600 px-4 py-2 text-white
                       disabled:opacity-50">
                        Clear Cart
                    </button>
                </section>

                {/* Counter Context */}
                <section className="rounded-xl border p-6 space-y-3">
                    <h2 className="text-xl font-bold">
                        Counter context
                        </h2>
                        <p> Count: {count}</p>

                        <div className="flex gap-2">
                            <button 
                            onClick={increment}
                            className="rounded bg-green-600 px-4 py-2 text-white">
                                +
                            </button>

                            <button
                            onClick={decrement}
                            className="rounded bg-gray-600 px-4 py-2 text-white">
                                -
                            </button>

                        </div>

                </section>

            </div>

        </main>
    )

}