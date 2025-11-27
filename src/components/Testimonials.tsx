const testimonials = [
  {
    quote:
      "Simo captured the charged moments between our vows—the glances, the quiet tears, the way the light wrapped around us at midnight. Every frame feels alive.",
    name: "Ella & Markus",
    role: "Lapland Destination Wedding",
  },
  {
    quote:
      "Our brand campaign doubled conversions, but more than that it translated the exact feeling we wanted people to experience when meeting us.",
    name: "Sanna Kuusela",
    role: "Creative Director, Lumi Goods",
  },
  {
    quote:
      "The portraits felt effortless. Simo guided me with such care and intention that the final collection felt like a true reflection of who I am.",
    name: "Amirah Lehto",
    role: "Actor & Writer",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-4xl px-6 py-24 text-white sm:px-12 lg:px-0"
    >
      <div className="mb-12 flex flex-col gap-4 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
          Stories
        </span>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          What clients feel when they step back into the moment.
        </h2>
      </div>
      <div className="grid gap-6">
        {testimonials.map(({ quote, name, role }) => (
          <blockquote
            key={name}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 p-8 text-left shadow-lg shadow-emerald-900/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-transparent to-transparent" />
            <div className="relative flex flex-col gap-4 text-zinc-200">
              <p className="text-lg italic leading-relaxed text-white/90">
                “{quote}”
              </p>
              <footer className="flex flex-col text-sm text-emerald-200">
                <span className="font-semibold uppercase tracking-[0.3em]">
                  {name}
                </span>
                <span className="text-xs text-zinc-400">{role}</span>
              </footer>
            </div>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

