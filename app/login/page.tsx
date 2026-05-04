"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (result?.error) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    window.location.href = "/";
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <section className="container py-16">
        <div className="mx-auto max-w-xl rounded-[2rem] border border-slate-200/80 bg-white p-10 shadow-xl shadow-slate-900/5">
          <h1 className="text-3xl font-semibold text-slate-900">Sign in to DTack</h1>
          <p className="mt-3 text-slate-600">Enter your email and password to access your cart and checkout.</p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm outline-none transition focus:border-brand-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm outline-none transition focus:border-brand-500"
              />
            </div>
            {error ? <p className="text-sm text-red-600">{error}</p> : null}
            <button type="submit" className="w-full rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">
              Sign in
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-600">
            New user? <a href="/signup" className="font-semibold text-brand-700">Create an account</a>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
