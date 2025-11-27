const services = [
  {
    title: "Wedding Narratives",
    description:
      "Full-day coverage with editorial flair, seamless timeline support, and handcrafted albums designed to become heirlooms.",
    stats: "120+ ceremonies documented",
  },
  {
    title: "Portrait Sessions",
    description:
      "Intimate portraits with cinematic lighting whether in your home, in the studio, or on-location in Finland’s wild landscapes.",
    stats: "Awarded Nordic Portrait Collective 2024",
  },
  {
    title: "Brand Campaigns",
    description:
      "Strategic art direction, storyboarding, and studio production that delivers scroll-stopping imagery for visionary brands.",
    stats: "Trusted by 40+ creative teams",
  },
];

export function ServiceHighlights() {
  return (
    <section
      id="services"
      className="mx-auto max-w-5xl px-6 py-24 text-white sm:px-12 lg:px-0"
    >
      <div className="mb-12 flex flex-col gap-4">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
          Services
        </span>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Signature experiences designed for people who feel deeply.
        </h2>
        <p className="max-w-2xl text-base text-zinc-300">
          Every booking includes thoughtful planning, precise lighting, curated
          locations, and meticulous retouching that keeps your images authentically
          you.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ title, description, stats }) => (
          <div
            key={title}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 p-8 shadow-xl shadow-emerald-900/20 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="relative flex flex-col gap-4">
              <h3 className="text-2xl font-semibold text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-zinc-300">
                {description}
              </p>
            </div>
            <span className="relative mt-8 inline-flex h-8 w-fit items-center rounded-full border border-emerald-300/50 px-4 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">
              {stats}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

