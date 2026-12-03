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
  return (
    <section className="w-full bg-[#010100] px-6 py-20 font-sans text-white sm:py-24 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        {/* Split Header */}
        <header className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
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

          <p className="max-w-sm text-sm leading-relaxed text-white/55">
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
                className="group relative flex min-h-[260px] flex-col justify-between p-7 transition-colors duration-300 hover:bg-[#141616] sm:min-h-[290px] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px -right-px h-[1.5px] origin-left scale-x-0 bg-white/85 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <span className="text-xs font-medium tracking-wider text-white/35">
                  {step.number}
                </span>

                <div className="my-12">
                  <h3 className="mb-3 text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/55">
                    {step.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-white/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                  <span>{step.tag}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Example Result Bar */}
          <div className="flex flex-col justify-between gap-3 border-t border-white/[0.12] px-7 py-4 text-xs sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-2 uppercase tracking-[0.16em] text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
              <span>Example result</span>
            </div>

            <p className="text-white/50">
              <span className="font-medium text-white">ALLOW_MATCH</span> —
              reports:Read allowed for alice@org.local via ReportsFullAccess and
              within the ReadOnlyAccess boundary.
            </p>

            <span className="text-white/40">Audit log written</span>
          </div>
        </div>
      </div>
    </section>
  );
}
