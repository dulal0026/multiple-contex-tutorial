"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contex/AuthContex";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    const success = login(email, password);

    if (success) {
      router.replace("/profile");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <main className="flex justify-center p-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4
                   rounded-xl border p-6
                   bg-white dark:bg-gray-900
                   dark:border-gray-700"
      >
        <h1 className="text-2xl font-bold">
          Login
        </h1>

        {error && (
          <p className="text-red-500">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="email" className="block mb-1">
            Email
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border p-2
                       dark:border-gray-700"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block mb-1">
            Password
          </label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded border p-2
                       dark:border-gray-700"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-blue-600
                     p-2 text-white"
        >
          Login
        </button>
      </form>
    </main>
  );
}