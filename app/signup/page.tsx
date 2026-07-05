"use client";

import React, { useActionState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signupUser } from "@/app/actions/auth";
import { Mic, CheckCircle2, AlertTriangle } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    async (prevState: unknown, formData: FormData) => {
      const res = await signupUser(prevState, formData);
      if (res.success) {
        // Wait 1.5 seconds and redirect to login
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      }
      return res;
    },
    null
  );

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
            Create your account
          </h2>
          <p className="text-sm text-[#64748B]">
            Start practicing English speaking and receive instant ratings.
          </p>
        </div>

        {/* Action States */}
        {state && !state.success && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-sm text-rose-800">
            <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500" />
            <div>{state.error}</div>
          </div>
        )}

        {state && state.success && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3 text-sm text-emerald-800">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
            <div>
              <p className="font-bold">{state.message}</p>
              <p className="text-xs text-slate-500 mt-1">Redirecting you to login page...</p>
            </div>
          </div>
        )}

        {/* Signup Form */}
        <form className="space-y-6" action={formAction}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl bg-[#FAFAFC] text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none transition-all"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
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
                required
                placeholder="Minimum 6 characters"
                className="w-full px-4 py-3 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl bg-[#FAFAFC] text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isPending}
              className="w-full flex justify-center py-3.5 bg-[#F5B800] hover:bg-[#E0B600] text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl text-sm font-bold shadow-sm hover:shadow transition-all hover-lift cursor-pointer"
            >
              {isPending ? (
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                "Create Account"
              )}
            </button>
          </div>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-2">
          <p className="text-sm text-[#64748B]">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-[#F5B800] hover:text-[#E0B600] transition-colors">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
