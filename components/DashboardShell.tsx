"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Mic, LayoutDashboard, History, User, LogOut, Menu, X } from "lucide-react";

interface DashboardShellProps {
  children: React.ReactNode;
  title: string;
  userName?: string | null;
}

export default function DashboardShell({ children, title, userName }: DashboardShellProps) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Speaking Practice", href: "/speaking", icon: Mic },
    { name: "History", href: "/history", icon: History },
    { name: "Profile", href: "/profile", icon: User },
  ];

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  const isActive = (href: string) => pathname === href;

  // Extract initials for avatar
  const getInitials = (name?: string | null) => {
    if (!name) return "S";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="flex min-h-screen bg-[#FAFAFC] dark:bg-[#FAFAFC] text-[#0F172A] w-full font-sans transition-colors duration-200">
      {/* 1. Left Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-[#E7EAF0] fixed inset-y-0 left-0 z-30">
        {/* Logo area */}
        <div className="h-16 flex items-center px-6 border-b border-[#E7EAF0]">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-[#0F172A]">
            <div className="p-1.5 bg-[#FFF5DC] rounded-xl text-[#F5B800]">
              <Mic className="h-5 w-5" />
            </div>
            <span className="font-extrabold tracking-tight">TalkEval</span>
          </Link>
        </div>

        {/* Navigation area */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-150 ${
                  active
                    ? "bg-[#FFF5DC] text-[#F5B800]"
                    : "text-[#64748B] hover:bg-[#FAFAFC] hover:text-[#0F172A]"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Logout area */}
        <div className="p-4 border-t border-[#E7EAF0]">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/10 transition-colors cursor-pointer"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* 2. Mobile Sidebar Drawer */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />

          {/* Drawer container */}
          <aside className="relative flex flex-col w-64 max-w-xs bg-white h-full shadow-2xl z-10 animate-slideRight">
            <div className="h-16 flex items-center justify-between px-6 border-b border-[#E7EAF0]">
              <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-[#0F172A]">
                <div className="p-1.5 bg-[#FFF5DC] rounded-xl text-[#F5B800]">
                  <Mic className="h-5 w-5" />
                </div>
                <span className="font-extrabold tracking-tight">TalkEval</span>
              </Link>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="p-1.5 hover:bg-[#FAFAFC] rounded-lg text-[#64748B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-150 ${
                      active
                        ? "bg-[#FFF5DC] text-[#F5B800]"
                        : "text-[#64748B] hover:bg-[#FAFAFC] hover:text-[#0F172A]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-[#E7EAF0]">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* 3. Main Workspace Container */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0 w-full">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-[#E7EAF0] sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center gap-3">
            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-[#FAFAFC] rounded-xl text-[#64748B]"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h2 className="text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
              {title}
            </h2>
          </div>

          {/* User information Topbar section */}
          <div className="flex items-center gap-3">
            {userName && (
              <span className="hidden sm:inline text-sm font-semibold text-[#64748B]">
                {userName}
              </span>
            )}
            <div className="h-9 w-9 rounded-full bg-[#FFF5DC] border border-[#F5B800]/25 flex items-center justify-center text-xs font-bold text-[#F5B800] select-none" title={userName || "User Avatar"}>
              {getInitials(userName)}
            </div>
          </div>
        </header>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
