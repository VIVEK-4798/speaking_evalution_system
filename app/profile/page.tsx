import React from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import ChangePasswordForm from "./change-password-form";
import DashboardShell from "@/components/DashboardShell";
import { User, Mail, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Profile & Settings - TalkEval",
};

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <DashboardShell title="Profile & Settings" userName={session.user.name}>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Headings */}
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
            Account Settings
          </h1>
          <p className="text-sm text-[#64748B]">
            Manage your personal profile details and security settings.
          </p>
        </div>

        {/* Profile Details Card */}
        <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2 border-b border-[#E7EAF0] pb-3">
            <User className="h-5 w-5 text-[#F5B800]" />
            Personal Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* User Name Info Block */}
            <div className="flex items-center gap-4 p-4 bg-[#FAFAFC] border border-[#E7EAF0] rounded-2xl">
              <div className="p-2.5 bg-[#FFF5DC] text-[#F5B800] rounded-xl">
                <User className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                  Full Name
                </span>
                <p className="text-sm font-bold text-[#0F172A] mt-0.5 truncate">
                  {session.user.name || "Student"}
                </p>
              </div>
            </div>

            {/* Email Info Block */}
            <div className="flex items-center gap-4 p-4 bg-[#FAFAFC] border border-[#E7EAF0] rounded-2xl">
              <div className="p-2.5 bg-[#FFF5DC] text-[#F5B800] rounded-xl">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                  Email Address
                </span>
                <p className="text-sm font-bold text-[#0F172A] mt-0.5 truncate" title={session.user.email || ""}>
                  {session.user.email}
                </p>
              </div>
            </div>

            {/* Account Status Info Block */}
            <div className="flex items-center gap-4 p-4 bg-[#FAFAFC] border border-[#E7EAF0] rounded-2xl">
              <div className="p-2.5 bg-[#FFF5DC] text-[#F5B800] rounded-xl">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                  Account Status
                </span>
                <p className="text-sm font-bold text-emerald-600 mt-0.5">
                  Active (Free Tier)
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Change Password Form */}
        <ChangePasswordForm />
      </main>
    </DashboardShell>
  );
}
