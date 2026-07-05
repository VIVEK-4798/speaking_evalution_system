"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mic, Menu, X } from "lucide-react";

interface NavbarProps {
  userName?: string | null;
}

export default function Navbar({ userName }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isLoggedIn = !!userName;

  const menuItems = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Benefits", href: "#benefits" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E7EAF0] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-[#0F172A]">
              <div className="p-1.5 bg-[#FFF5DC] rounded-xl text-[#F5B800]">
                <Mic className="h-5 w-5" />
              </div>
              <span className="font-extrabold tracking-tight">TalkEval</span>
            </Link>
          </div>

          {/* Center: Navigation Menu (Desktop Only) */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right: Auth Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="px-5 py-2.5 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl text-sm font-bold shadow-sm hover:shadow transition-all hover-lift cursor-pointer"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="px-5 py-2.5 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl text-sm font-bold shadow-sm hover:shadow transition-all hover-lift cursor-pointer"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-[#64748B] hover:bg-[#FAFAFC] hover:text-[#0F172A]"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-[#E7EAF0] bg-white px-4 py-4 space-y-3">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-semibold text-[#64748B] hover:text-[#0F172A]"
            >
              {item.name}
            </a>
          ))}
          <div className="h-px bg-[#E7EAF0] my-2" />
          <div className="flex flex-col gap-2 pt-1">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="w-full text-center px-4 py-3 bg-[#F5B800] text-white rounded-2xl text-sm font-bold shadow-sm"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-2.5 bg-white border border-[#E7EAF0] text-[#64748B] rounded-2xl text-sm font-semibold"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-3 bg-[#F5B800] text-white rounded-2xl text-sm font-bold shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
