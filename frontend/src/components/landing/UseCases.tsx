import { ServerCog } from "lucide-react";

type Feature = {
  category: string;
  title: string;
  description: string;
  iconSrc?: string;
};

const features: Feature[] = [
  {
    category: "POLICY AUTHORING",
    title: "Declarative JSON Policies",
    description:
      "Define access with a familiar policy language built around Effect, Action, and Resource—without embedding authorization logic in application code.",
    iconSrc: "/file-json.svg",
  },
  {
    category: "PRE-DEPLOYMENT TESTING",
    title: "Interactive Policy Simulator",
    description:
      "Dry-run any principal, action, and resource combination before release and inspect exactly how the final decision was reached.",
    iconSrc: "/terminal.svg",
  },
  {
    category: "PRIVILEGE CONTROL",
    title: "Hard Permission Boundaries",
    description:
      "Set an enforceable ceiling on each identity so attached user or group policies can never grant more access than intended.",
    iconSrc: "/shield-ban.svg",
  },
  {
    category: "RUNTIME ENFORCEMENT",
    title: "Self-Administered Middleware",
    description:
      "Protect every management route with Citadel's own authorization engine instead of relying on hardcoded roles or hidden admin bypasses.",
  },
  {
    category: "IDENTITY MANAGEMENT",
    title: "Users, Groups & Inheritance",
    description:
      "Organize identities into groups, attach reusable policies, and resolve effective permissions across every inherited relationship.",
    iconSrc: "/git-fork.svg",
  },
  {
    category: "OBSERVABILITY",
    title: "Immutable Audit Logs & Sessions",
    description:
      "Record every authorization outcome with its reason and request context while short-lived rotating sessions reduce credential exposure.",
    iconSrc: "/logs.svg",
  },
];

export default function UseCases() {
  return (
    <section
      id="features"
      className="w-full bg-[#010100] px-6 py-20 text-white sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Centered Header */}
        <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <div className="mb-6 flex items-center justify-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#3182ce]">
              Features
            </span>
          </div>

          <h2 className="text-4xl font-normal tracking-[-0.04em] leading-[1.03] text-white sm:text-5xl md:text-[56px]">
            Built for Zero-Trust
            <br />
            Authorization
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/50 sm:text-[15px]">
            Everything you need to author policies, cap privileges, test access
            paths, and audit every decision.
          </p>
        </header>

        {/* 3x2 Sharp-Cornered Card Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group relative flex min-h-[260px] flex-col justify-between border border-white/[0.12] bg-[#0C0D0D] p-7 transition-colors duration-300 hover:border-white/25 hover:bg-[#141616] sm:min-h-[290px] sm:p-8"
            >
              {/* Left-to-right bright top edge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px -right-px h-[1.5px] origin-left scale-x-0 bg-white/85 transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              {/* Top Row: SVG Box + Category */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center bg-[#21283B] transition-colors duration-300 group-hover:bg-[#2C3754]">
                  {feature.iconSrc ? (
                    <img
                      src={feature.iconSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 brightness-0 invert opacity-90 transition-opacity group-hover:opacity-100"
                    />
                  ) : (
                    <ServerCog
                      aria-hidden="true"
                      className="h-5 w-5 text-white/90"
                      strokeWidth={1.75}
                    />
                  )}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 transition-colors group-hover:text-white/65">
                  {feature.category}
                </span>
              </div>

              {/* Bottom Copy */}
              <div className="mt-14">
                <h3 className="mb-3 text-xl font-medium tracking-[-0.02em] leading-snug text-white">
                  {feature.title}
                </h3>
                <p className="text-xs leading-relaxed text-white/50 sm:text-[13px]">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
