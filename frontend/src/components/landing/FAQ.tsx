"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const faqs = [
  {
    q: "What makes Citadel's policy engine different?",
    a: "Citadel uses a native, AWS-style JSON policy evaluator. Instead of hardcoding roles, you author declarative policies with Effect, Action, and Resource fields—giving you fine-grained zero-trust authorization out of the box.",
  },
  {
    q: "How does Citadel evaluate effective permissions?",
    a: "It resolves permissions in real time across user policies, group memberships, and permission boundaries. Explicit Deny statements always override everything, followed by explicit Allows capped by boundaries. If neither matches, access is implicitly denied.",
  },
  {
    q: "How do permission boundaries prevent privilege escalation?",
    a: "A permission boundary sets the absolute maximum permissions an identity can exercise. Even if an attached user or group policy grants broader actions, any request outside the boundary is blocked with BOUNDARY_DENY.",
  },
  {
    q: "Can I test JSON policies before deploying them?",
    a: "Yes. Citadel includes a Policy Simulator where you can dry-run any user, action, and target resource to inspect the decision, evaluation path, and matched policy statement in real time.",
  },
  {
    q: "What happens if I attach a wildcard Deny (*) policy to my admin user?",
    a: "You will immediately lock yourself out of the dashboard, audit logs, and settings—because Citadel's own management routes are enforced by the exact same policy engine.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>();
  const sectionRef = useRef<HTMLElement>(null);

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

        tl.from(".faq-header", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          clearProps: "transform,opacity",
        }).from(
          ".faq-item",
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#010100] px-6 py-20 font-sans text-white sm:py-24 lg:px-10"
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-12 lg:flex-row lg:items-start lg:gap-20">
        {/* Left Header */}
        <header className="faq-header lg:w-[38%] lg:shrink-0">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#3182ce]">
            FAQ
          </span>
          <h2 className="mt-4 text-4xl font-medium tracking-[-0.03em] leading-[1.05] text-white sm:text-5xl">
            Frequently asked
            <br />
            questions.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
            Everything you need to know about Citadel&apos;s policy engine,
            boundaries, and audit trail.
          </p>
        </header>

        {/* Right Accordion Stack */}
        <div className="flex flex-col gap-3 lg:w-[62%]">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className={`faq-item group border transition-colors duration-300 ${isOpen
                    ? "border-white/25 bg-[#0C0D0D]"
                    : "border-white/[0.12] bg-[#0C0D0D] hover:border-white/25 hover:bg-[#141616]"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left sm:px-7 sm:py-6"
                >
                  <span
                    className={`text-base font-medium tracking-tight transition-colors sm:text-lg ${isOpen
                        ? "text-white"
                        : "text-white/75 group-hover:text-white"
                      }`}
                  >
                    {faq.q}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-xl font-light text-white/60 transition-transform duration-300 group-hover:text-white ${isOpen ? "rotate-45 text-white" : ""
                      }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-white/70 sm:px-7">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
