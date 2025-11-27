export function CallToAction() {
  return (
    <section
      id="book"
      className="mx-auto max-w-3xl rounded-3xl border border-emerald-300/40 bg-gradient-to-br from-emerald-600/30 via-zinc-900 to-zinc-950 px-6 py-16 text-white shadow-2xl shadow-emerald-900/40 sm:px-12"
    >
      <div className="flex flex-col gap-6 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200">
          Book a discovery call
        </span>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Let’s design a photography experience that feels like you.
        </h2>
        <p className="text-base text-zinc-200">
          Share your date, vision, and location. I’ll respond within 24 hours
          with tailored ideas, timeline guidance, and transparent pricing.
        </p>
      </div>
      <form className="mt-10 grid gap-4 text-left sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-300">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Ella Virtanen"
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:border-emerald-300 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-300">
            Email
          </label>
          <input
            type="email"
            placeholder="ella@example.com"
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:border-emerald-300 focus:outline-none"
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-300">
            Event Date
          </label>
          <input
            type="text"
            placeholder="June 28, 2025"
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:border-emerald-300 focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-300">
            Session Type
          </label>
          <select className="mt-2 w-full appearance-none rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white focus:border-emerald-300 focus:outline-none">
            <option className="bg-zinc-950 text-white">Wedding</option>
            <option className="bg-zinc-950 text-white">Portrait</option>
            <option className="bg-zinc-950 text-white">Brand Campaign</option>
            <option className="bg-zinc-950 text-white">Editorial / Fashion</option>
            <option className="bg-zinc-950 text-white">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-300">
            Tell me everything
          </label>
          <textarea
            rows={4}
            placeholder="Share your story, inspiration, and what matters most."
            className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:border-emerald-300 focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-950 transition hover:bg-emerald-400"
          >
            Reserve Your Date
          </button>
        </div>
      </form>
    </section>
  );
}

