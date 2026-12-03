"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  {
    number: "01",
    title: "Resolve the identity",
    description:
      "Load the user, group memberships, and every attached managed or inline policy.",
    tag: "Identity context",
  },
  {
    number: "02",
    title: "Evaluate the request",
    description:
      "Match the action and resource, apply explicit denies, then enforce the permission boundary.",
    tag: "Policy evaluation",
  },
  {
    number: "03",
    title: "Return the decision",
    description:
      "Return a reason code and record the actor, action, resource, IP address, and outcome.",
    tag: "Decision + audit",
  },
];



export default function WhyCitadel() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const t1 = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        t1.from(".hiw-header", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          clearProps: "transform,opacity",
        })

          .from(
            ".hiw-step",
            {
              y: 24,
              opacity: 0,
              duration: 0.65,
              stagger: 0.14,
              clearProps: "transform,opacity"
            },
            "-=0.35"
          )
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#010100] px-6 pt-14 pb-20 font-sans text-white sm:pt-20 sm:pb-24 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        {/* Split Header */}
        <header className="hiw-header mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#3182ce]">
              How it works
            </span>
            <h2 className="mt-4 text-4xl font-medium tracking-[-0.03em] leading-[1.05] text-white sm:text-5xl">
              A predictable evaluation
              <br />
              path, every time.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-white/70">
            Every request follows the same ordered checks, from identity context
            to an auditable reason code.
          </p>
        </header>

        {/* 3-Step Pipeline + Example Result Strip */}
        <div className="border border-white/[0.12] bg-[#0C0D0D]">
          <div className="grid grid-cols-1 divide-y divide-white/[0.12] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {steps.map((step) => (
              <article
                key={step.number}
                className="hiw-step group relative flex min-h-[260px] flex-col justify-between p-7 transition-colors duration-300 hover:bg-[#141616] sm:min-h-[290px] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px -right-px h-[1.5px] origin-left scale-x-0 bg-white/85 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <span className="text-xs font-medium tracking-wider text-white/60">
                  {step.number}
                </span>

                <div className="my-12">
                  <h3 className="mb-3 text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">
                    {step.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-white/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                  <span>{step.tag}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Example Result Bar */}
          <div className="flex flex-col justify-between gap-3 border-t border-white/[0.12] px-7 py-4 text-xs sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-2 uppercase tracking-[0.16em] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              <span>Example result</span>
            </div>

            <p className="text-white/65">
              <span className="font-medium text-white">ALLOW_MATCH</span> —
              reports:Read allowed for alice@org.local via ReportsFullAccess and
              within the ReadOnlyAccess boundary.
            </p>

            <span className="text-white/60">Audit log written</span>
          </div>
        </div>
      </div>
    </section>
  );
}
