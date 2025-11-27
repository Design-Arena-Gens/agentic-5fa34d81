import Image from "next/image";
import Link from "next/link";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1520854221050-0f4caff449fb",
    alt: "Bride and groom embracing in warm light",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2",
    alt: "Portrait of a woman with dramatic lighting",
  },
  {
    src: "https://images.unsplash.com/photo-1473186505569-9c61870c11f9",
    alt: "Photographer capturing city skyline at dusk",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900/80 to-emerald-900/40" />
        <div className="absolute inset-0 opacity-30">
          <div className="mx-auto grid h-full w-full max-w-6xl grid-cols-1 gap-6 px-6 py-24 sm:grid-cols-3 sm:px-12">
            {heroImages.map((image, index) => (
              <div
                key={image.src}
                className="relative hidden overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/40 shadow-2xl shadow-emerald-900/30 backdrop-blur-lg sm:block"
                style={{
                  animationDelay: `${index * 0.2}s`,
                }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  className="object-cover transition-transform duration-[4500ms] ease-[cubic-bezier(0.2,0,0,1)] hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[85vh] w-full max-w-5xl flex-col gap-10 px-6 py-32 sm:px-12 lg:px-0">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Photography by Simo
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Cinematic storytelling through light, crafted in Finland for the
            world.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-200">
            I’m Simo, a photographer who believes every frame should feel like a
            memory rediscovered. From intimate weddings to bold brand campaigns,
            I create imagery that feels honest, luminous, and unmistakably you.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Link
            href="#book"
            className="w-full rounded-full bg-emerald-500 px-8 py-3 text-center text-base font-semibold text-zinc-950 transition hover:bg-emerald-400 sm:w-auto"
          >
            Book a Session
          </Link>
          <Link
            href="#portfolio"
            className="w-full rounded-full border border-white/40 px-8 py-3 text-center text-base font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-200 sm:w-auto"
          >
            View Portfolio
          </Link>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-zinc-300">
            <div className="h-px w-10 bg-zinc-500" aria-hidden />
            Helsinki · Turku · World
          </div>
        </div>
      </div>
    </section>
  );
}

