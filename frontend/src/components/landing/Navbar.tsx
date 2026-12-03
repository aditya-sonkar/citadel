"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  isLoggedIn?: boolean;
  activeSection?: string;
}

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Features", href: "/#features" },
  { label: "How it Works", href: "/#what-we-do" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Support", href: "/#faq" },
];

export default function Navbar({ isLoggedIn }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full absolute z-50 px-6 lg:px-10">
      <div className="mx-auto max-w-[1320px] h-20 flex items-center justify-between">
        {/* --- 1. Left: Brand Logo & Name --- */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-[18px] w-[18px] text-white"
            fill="currentColor"
          >
            <rect
              x="9.4"
              y="2.6"
              width="5.2"
              height="5.2"
              transform="rotate(45 12 5.2)"
            />
            <rect
              x="2.6"
              y="9.4"
              width="5.2"
              height="5.2"
              transform="rotate(45 5.2 12)"
            />
            <rect
              x="16.2"
              y="9.4"
              width="5.2"
              height="5.2"
              transform="rotate(45 18.8 12)"
            />
            <rect
              x="9.4"
              y="16.2"
              width="5.2"
              height="5.2"
              transform="rotate(45 12 18.8)"
            />
          </svg>
          <span className="text-white font-medium text-lg tracking-tight">
            Citadel
          </span>
        </Link>

        {/* --- 2. Center: Navigation Items --- */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* --- 3. Right: CTA Button + Mobile Hamburger --- */}
        <div className="flex items-center gap-3">
          <Link
            href={isLoggedIn ? "/dashboard" : "/login"}
            className="hidden sm:inline-flex px-5 py-2.5 bg-[#0C0D0D] hover:bg-[#141616] text-white text-sm font-medium border border-white/15 shadow-sm hover:border-white/30 transition-all duration-200"
          >
            {isLoggedIn ? "Open Console" : "Get Started Free"}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex md:hidden h-10 w-10 items-center justify-center border border-white/15 bg-[#0C0D0D] text-white/80 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* --- Mobile Dropdown Menu --- */}
      {mobileOpen && (
        <div className="mx-auto max-w-[1320px] md:hidden border border-white/[0.12] bg-[#0C0D0D]/95 p-5 shadow-2xl backdrop-blur-xl">
          <nav className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/[0.06] py-3 text-sm font-medium text-white/75 transition-colors hover:text-white last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href={isLoggedIn ? "/dashboard" : "/login"}
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex w-full items-center justify-center bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-zinc-200 sm:hidden"
          >
            {isLoggedIn ? "Open Console" : "Get Started Free"}
          </Link>
        </div>
      )}
    </header>
  );
}
