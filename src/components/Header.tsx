
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import ThemeToggle from "@/components/ThemeToogle"
import CartBadge from "@/components/CartBadge";
import { useAuth } from "@/contex/AuthContex";

export default function Header() {
  const {
    user,
    isAuthenticated,
    isLoading,
    logout,
  } = useAuth();

  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <header
      className="flex flex-wrap items-center
                 justify-between gap-4 border-b p-4
                 bg-white dark:bg-gray-900
                 dark:border-gray-700"
    >
      <Link href="/" className="text-xl font-bold">
        React Context
      </Link>

      <nav className="flex flex-wrap items-center gap-4">
        <Link href="/">Home</Link>

        <Link href="/counter">
          Counter
        </Link>

        <Link href="/products">
          Products
        </Link>
        <Link href="/context-status">
        Contex-Status
        </Link>

        <CartBadge />

        {!isLoading && (
          <>
            {isAuthenticated ? (
              <>
                <Link href="/profile">
                  {user?.name}
                </Link>

                <button
                  onClick={handleLogout}
                  className="rounded bg-red-600
                             px-4 py-2 text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded bg-blue-600
                           px-4 py-2 text-white"
              >
                Login
              </Link>
            )}
          </>
        )}

        <ThemeToggle />
      </nav>
    </header>
  );
}