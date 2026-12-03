"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#010100] text-white pt-28 sm:pt-32 md:pt-36">
      <div className="max-w-[1770px] mx-auto">
        {/* ── 1. Background Image + Gradient Overlay ── */}
        <div className="absolute top-0 inset-x-0 w-full h-full z-0 overflow-hidden">
          <img
            src="/images/citadel_bg.png"
            alt="Scenic Mountain Background"
            className="w-full h-full object-cover object-top opacity-80"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#010100] via-[#010100]/80 to-transparent" />
        </div>
        {/* ── 2. Hero Content Container ── */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col items-center text-center">

          {/* Main Heading */}
          <h1 className="text-[clamp(25px,4.2vw,45px)] tracking-tight text-white max-w-4xl leading-[1.08] mb-6 drop-shadow-sm">
            Identity and Access Control <br />
            <span className="text-white">Without The Complexity</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[clamp(14px,4.2vw,20px)] text-white/80 max-w-2xl font-normal leading-relaxed mb-8 drop-shadow">
            Meet Citadel — a self-administered IAM system with declarative JSON policies, hard permission boundaries, and real-time path tracing before you deploy.
          </p>

          {/* Action Buttons */}
          <div className="flex w-full sm:w-auto flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-8">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-7 py-3 bg-[#0C0D0D] hover:bg-[#141616] text-white text-sm font-medium text-center border border-white/15 shadow-xl transition-all"
            >
              Launch Console
            </Link>
            <Link
              href="#how-it-works"
              className="w-full sm:w-auto px-7 py-3 bg-white hover:bg-zinc-100 text-black text-sm font-medium text-center shadow-xl transition-all"
            >
              See How It Works
            </Link>
          </div>

          {/* {Dashboard Image} */}
          <div className="relative w-full max-w-6xl">
            <img
              src="/images/citadel-dashboard.png" // Dashboard Image Desktop
              alt="Citadel IAM Platform Showcase"
              className="hidden md:block w-full h-auto object-cover"
            />

            <img
              src="/images/citadel_dashboard_sm.png" // Dashboard Image Mobile
              alt="Citadel IAM Platform Mobile"
              className="block md:hidden w-full h-auto"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32 md:h-40 bg-gradient-to-t from-[#010100] via-[#010100]/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}