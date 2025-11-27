const steps = [
  {
    title: "Discovery & Vision",
    description:
      "We explore your story, translate feelings into visual language, and map the light-driven concepts that will guide the shoot.",
  },
  {
    title: "Production & Direction",
    description:
      "From location scouting to styling and timeline orchestration, every detail is handled so you can stay immersed in the moment.",
  },
  {
    title: "Editing & Delivery",
    description:
      "Meticulous color grading, heirloom albums, and cinematic galleries delivered within four weeks with full usage rights.",
  },
];

export function Process() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-white sm:px-12 lg:px-0">
      <div className="mb-12 flex flex-col gap-4">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
          Approach
        </span>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          An intentional process that keeps you present while I work the light.
        </h2>
        <p className="max-w-2xl text-base text-zinc-300">
          You deserve more than beautiful pictures—you deserve an experience that
          feels effortless. This framework anchors every project we shoot
          together.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {steps.map(({ title, description }, index) => (
          <div
            key={title}
            className="relative flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-zinc-900/50 p-8 shadow-xl shadow-emerald-900/20"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200">
              0{index + 1}
            </span>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="text-sm leading-relaxed text-zinc-300">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

