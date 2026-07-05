"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Mic, AlertTriangle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid email or password. Please try again.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFC] px-4 py-12 text-[#0F172A] font-sans">
      <div className="max-w-md w-full space-y-8 bg-white border border-[#E7EAF0] p-8 sm:p-10 rounded-2xl shadow-md">
        {/* Logo and Headings */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-[#0F172A]">
            <div className="p-1.5 bg-[#FFF5DC] rounded-xl text-[#F5B800]">
              <Mic className="h-5 w-5" />
            </div>
            <span className="font-extrabold tracking-tight">TalkEval</span>
          </Link>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
            Log in to your account
          </h2>
          <p className="text-sm text-[#64748B]">
            Welcome back! Let us resume speaking practice.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex gap-3 text-sm text-rose-800">
            <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500" />
            <div>{error}</div>
          </div>
        )}

        {/* Login Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl bg-[#FAFAFC] text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none transition-all"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl bg-[#FAFAFC] text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3.5 bg-[#F5B800] hover:bg-[#E0B600] text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl text-sm font-bold shadow-sm hover:shadow transition-all hover-lift cursor-pointer"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                "Log In"
              )}
            </button>
          </div>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-2">
          <p className="text-sm text-[#64748B]">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-bold text-[#F5B800] hover:text-[#E0B600] transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
