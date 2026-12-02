"use client"

import type { ReactNode } from "react"

import { ThemeProvider } from "@/contex/ThemeContext"
import { AuthProvider } from "@/contex/AuthContex"
import { CartProvider } from "@/contex/CartContext"
import { CounterProvider } from "@/contex/CounterContex"


interface AppProvidersProps {
    children: ReactNode
}

export default function AppProviders({
    children
}: AppProvidersProps) {

    return (
        <ThemeProvider>
            <AuthProvider>
                <CartProvider>
                    <CounterProvider>
                        {children}
                    </CounterProvider>
                </CartProvider>
            </AuthProvider>
        </ThemeProvider>
    )

}