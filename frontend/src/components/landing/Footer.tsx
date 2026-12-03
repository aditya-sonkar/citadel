import Link from "next/link";

const columns = [
  {
    title: "PRODUCT",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it Works", href: "/#how-it-works" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Console", href: "/login" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "Policy Engine", href: "/#features" },
      { label: "Simulator", href: "/#how-it-works" },
      { label: "Security", href: "/#features" },
      { label: "Create Account", href: "/signup" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "Overview", href: "/#home" },
      { label: "Support", href: "/#faq" },
      { label: "Get Started", href: "/#cta" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#010100] px-6 font-sans text-white lg:px-10">
      <div className="mx-auto max-w-[1320px] pt-16 pb-8">
        {/* Top Content */}
        <div className="flex flex-col justify-between gap-12 pb-16 lg:flex-row lg:gap-20">
          {/* Brand Column */}
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2.5">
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
              <span className="text-lg font-medium tracking-tight text-white">
                Citadel
              </span>
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-white/65 sm:text-[13px]">
              Authorization infrastructure for teams that need to know why.
            </p>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16 lg:gap-24">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <span className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                  {col.title}
                </span>
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-xs text-white/65 transition-colors hover:text-white sm:text-[13px]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-[11px] text-white/60 sm:flex-row sm:items-center">
          <span>© 2026 Citadel IAM. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/#faq" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/#faq" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="/#faq" className="transition-colors hover:text-white">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
