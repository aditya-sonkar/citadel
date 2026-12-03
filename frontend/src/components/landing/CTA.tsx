import Image from "next/image";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="w-full bg-[#010100] px-6 py-20 font-sans text-white sm:py-24 lg:px-10">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden border border-white/[0.12]">
        {/* Mountain Background + Subtle Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <Image
            src="/images/citadel_bg.png"
            alt=""
            fill
            sizes="(max-width: 1320px) 100vw, 1320px"
            quality={75}
            className="object-cover object-center"
          />
          <div className="dot-grid absolute inset-0 opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/35" />
        </div>

        {/* Centered Banner Content */}
        <div className="relative z-10 mx-auto max-w-2xl px-6 py-20 text-center sm:py-24">
          <h2 className="text-3xl font-medium tracking-[-0.03em] leading-[1.08] text-white drop-shadow-sm sm:text-4xl md:text-5xl">
            Ship authorization you
            <br />
            can explain.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-white/95 drop-shadow-sm sm:text-sm">
            Build your first policy, test every access path, and enforce it from
            your application in minutes.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center bg-white px-7 py-3 text-xs font-medium text-black shadow-lg transition-colors hover:bg-zinc-100 sm:text-sm"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
