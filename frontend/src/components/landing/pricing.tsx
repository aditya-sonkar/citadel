"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const plans = [
  {
    name: "Developer",
    description: "Everything you need to add IAM to your app.",
    monthly: "$0",
    annual: "$0",
    cta: "Start building",
    href: "/signup",
    features: [
      "Up to 5 users & groups",
      "Managed & inline JSON policies",
      "Interactive policy simulator",
      "Audit logs & JWT sessions",
    ],
  },
  {
    name: "Team",
    badge: "Popular",
    description: "Advanced controls for growing engineering teams.",
    monthly: "$49",
    annual: "$39",
    cta: "Start free trial",
    href: "/signup",
    featured: true,
    features: [
      "Unlimited users & groups",
      "Hard permission boundaries",
      "Delegation bypass protection",
      "Extended audit trail",
    ],
  },
  {
    name: "Enterprise",
    description: "Custom deployment and scale for larger orgs.",
    monthly: "Custom",
    annual: "Custom",
    cta: "Talk to sales",
    href: "/signup",
    features: [
      "Self-hosted or dedicated cloud",
      "Custom audit retention",
      "Multi-environment isolation",
      "Dedicated support",
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const hasToggledRef = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        tl.from(".pricing-header", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          clearProps: "transform,opacity",
        }).from(
          ".pricing-card",
          {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        );
      });
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!hasToggledRef.current) {
        hasToggledRef.current = true;
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pricing-amount",
          { y: 6, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.24,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [annual] }
  );

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="w-full bg-[#010100] px-6 py-20 font-sans text-white sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <header className="pricing-header mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#3182ce]">
            Pricing
          </span>
          <h2 className="mt-4 text-4xl font-medium tracking-[-0.03em] leading-[1.05] text-white sm:text-5xl">
            Start secure. Scale without limits.
          </h2>

          <div className="mt-8 inline-flex items-center gap-3">
            <div className="inline-flex border border-white/15 bg-[#0C0D0D] p-1">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`cursor-pointer px-4 py-1.5 text-xs font-medium transition-colors ${
                  !annual
                    ? "bg-white text-black"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`cursor-pointer px-4 py-1.5 text-xs font-medium transition-colors ${
                  annual
                    ? "bg-white text-black"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Annual
              </button>
            </div>
            <span className="text-xs font-medium text-white/65">Save 20%</span>
          </div>
        </header>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            const hasPeriod = price !== "Custom";

            return (
              <article
                key={plan.name}
                className={`pricing-card group relative flex flex-col justify-between border px-7 transition-colors duration-300 sm:px-8 ${
                  plan.featured
                    ? "min-h-[520px] border-white/[0.18] border-t-white/85 bg-[#21283B] py-10 sm:py-12"
                    : "min-h-[460px] border-white/12 bg-[#0C0D0D] py-8 hover:border-white/25 hover:bg-[#141616] sm:py-9"
                }`}
              >
                {!plan.featured && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-px -left-px -right-px h-[1.5px] origin-left scale-x-0 bg-white/85 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-medium tracking-tight text-white">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/90">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                    {plan.description}
                  </p>

                  <div className="pricing-amount mt-8 flex items-baseline gap-1.5">
                    <span className="text-4xl font-medium tracking-tight text-white sm:text-[42px]">
                      {price}
                    </span>
                    {hasPeriod && (
                      <span className="text-sm text-white/65">/ month</span>
                    )}
                  </div>

                  <Link
                    href={plan.href}
                    className={`mt-8 flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors ${
                      plan.featured
                        ? "bg-white text-black hover:bg-zinc-200"
                        : "border border-white/15 bg-white/[0.03] text-white hover:border-white/35 hover:bg-white/[0.07]"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>

                <ul className="mt-8 flex flex-col gap-3.5 border-t border-white/10 pt-6">
                  {plan.features.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-white/75"
                    >
                      <Check
                        className={`h-4 w-4 shrink-0 ${
                          plan.featured ? "text-white/90" : "text-[#3182ce]"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
