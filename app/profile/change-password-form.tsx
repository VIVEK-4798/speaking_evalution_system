"use client";

import React, { useActionState, useState } from "react";
import { changePassword } from "@/app/actions/profile";
import { KeyRound, CheckCircle2, AlertTriangle } from "lucide-react";

export default function ChangePasswordForm() {
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const [state, formAction, isPending] = useActionState(
    async (prevState: unknown, formData: FormData) => {
      setLocalError(null);
      const newPassword = formData.get("newPassword") as string;

      if (newPassword !== confirmPassword) {
        setLocalError("New passwords do not match.");
        return { success: false, error: "New passwords do not match." };
      }

      const res = await changePassword(prevState, formData);
      if (res.success) {
        // Clear confirm password input on success
        setConfirmPassword("");
      }
      return res;
    },
    null
  );

  return (
    <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
      <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2 border-b border-[#E7EAF0] pb-3">
        <KeyRound className="h-5 w-5 text-[#F5B800]" />
        Change Password
      </h2>

      {/* Success Alert */}
      {state && state.success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
          <div>{state.message}</div>
        </div>
      )}

      {/* Error Alert */}
      {(localError || (state && !state.success)) && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-sm text-rose-800">
          <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500" />
          <div>{localError || state?.error}</div>
        </div>
      )}

      <form action={formAction} className="space-y-4 max-w-md">
        <div>
          <label
            htmlFor="currentPassword"
            className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2"
          >
            Current Password
          </label>
          <input
            id="currentPassword"
            name="currentPassword"
            type="password"
            required
            disabled={isPending}
            placeholder="••••••••"
            className="w-full px-4 py-3 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl bg-[#FAFAFC] text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="newPassword"
            className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2"
          >
            New Password
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            required
            disabled={isPending}
            placeholder="••••••••"
            className="w-full px-4 py-3 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl bg-[#FAFAFC] text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-xs font-bold text-[#64748B] uppercase tracking-wider mb-2"
          >
            Confirm New Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            disabled={isPending}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-3 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl bg-[#FAFAFC] text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none transition-all"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isPending}
            className="flex items-center justify-center gap-2 px-5 py-3.5 bg-[#F5B800] hover:bg-[#E0B600] text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl text-sm font-bold shadow-sm hover:shadow transition-all hover-lift cursor-pointer"
          >
            {isPending ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Updating password...
              </>
            ) : (
              "Update Password"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
