"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Keep LCP heading & hero bg at opacity: 1 so Lighthouse LCP is never delayed
        tl.from(".hero-bg-img", {
          scale: 1.05,
          duration: 1.2,
          ease: "power2.out",
          clearProps: "scale",
        })
          .from(
            ".hero-heading",
            {
              y: 16,
              duration: 0.65,
              clearProps: "transform",
            },
            0
          )
          .from(
            ".hero-animate",
            {
              y: 22,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.08
          );

        gsap.to(".hero-bg-parallax", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden bg-[#010100] text-white pt-28 sm:pt-32 md:pt-36"
    >
      <div className="max-w-[1770px] mx-auto">
        {/* ── 1. Background Image + Gradient Overlay ── */}
        <div className="absolute top-0 inset-x-0 w-full h-full z-0 overflow-hidden">
          <div className="hero-bg-parallax w-full h-[112%] -top-[6%] relative will-change-transform">
            <Image
              src="/images/citadel_bg.png"
              alt=""
              fill
              priority
              sizes="100vw"
              quality={75}
              className="hero-bg-img object-cover object-center opacity-80 will-change-transform"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 sm:h-48"
            style={{
              background:
                "linear-gradient(to top, #010100 0%, #010100 22%, rgba(1, 1, 0, 0.75) 58%, transparent 100%)",
            }}
          />
        </div>
        {/* ── 2. Hero Content Container ── */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
          {/* Main Heading */}
          <h1 className="hero-heading text-[clamp(25px,4.2vw,45px)] tracking-tight text-white max-w-4xl leading-[1.08] mb-6 drop-shadow-sm">
            Identity and Access Control <br />
            <span className="text-white">Without The Complexity</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-animate text-[clamp(14px,4.2vw,20px)] text-white/85 max-w-2xl font-normal leading-relaxed mb-8 drop-shadow">
            Meet Citadel — a self-administered IAM system with declarative JSON
            policies, hard permission boundaries, and real-time path tracing
            before you deploy.
          </p>

          {/* Action Buttons */}
          <div className="hero-animate flex w-full sm:w-auto flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-8">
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

          {/* Dashboard Showcase */}
          <div className="hero-animate relative w-full max-w-6xl">
            <div className="relative w-full">
              <Image
                src="/images/citadel-dashboard.png"
                alt="Citadel IAM Platform Showcase"
                width={1920}
                height={1080}
                sizes="(max-width: 1152px) 100vw, 1152px"
                quality={80}
                className="hidden md:block w-full h-auto object-cover"
              />

              <Image
                src="/images/citadel_dashboard_sm.png"
                alt="Citadel IAM Platform Mobile"
                width={352}
                height={755}
                sizes="100vw"
                quality={80}
                className="block md:hidden w-full h-auto"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 sm:h-32"
                style={{
                  background:
                    "linear-gradient(to top, #010100 0%, #010100 24%, rgba(1, 1, 0, 0.68) 60%, transparent 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
