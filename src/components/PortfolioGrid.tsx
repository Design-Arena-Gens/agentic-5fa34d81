import Image from "next/image";

const portfolioImages = [
  {
    src: "https://images.unsplash.com/photo-1520854221050-0f4caff449fb",
    title: "Evergreen Vows",
    category: "Wedding",
    location: "Nuuksio National Park",
  },
  {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    title: "Studio Noir",
    category: "Portrait",
    location: "Simo Studio, Helsinki",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    title: "Aurora Campaign",
    category: "Brand",
    location: "Lapland Creative",
  },
  {
    src: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce",
    title: "City Embrace",
    category: "Couples",
    location: "Turku Riverfront",
  },
  {
    src: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07",
    title: "Editorial Flow",
    category: "Fashion",
    location: "Helsinki Warehouse",
  },
  {
    src: "https://images.unsplash.com/photo-1525130413817-d45c1d127c42",
    title: "Harvest Light",
    category: "Lifestyle",
    location: "Korpo, Finland",
  },
];

export function PortfolioGrid() {
  return (
    <section
      id="portfolio"
      className="mx-auto max-w-5xl px-6 py-24 text-white sm:px-12 lg:px-0"
    >
      <div className="mb-12 flex flex-col gap-4">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
          Portfolio
        </span>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Light-chasing adventures from Helsinki to the Arctic Circle.
        </h2>
        <p className="max-w-2xl text-base text-zinc-300">
          Every collection is curated to showcase authentic movement, luminous
          color grading, and the quiet moments that most photographers miss.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {portfolioImages.map(({ src, title, category, location }) => (
          <article
            key={src}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 shadow-lg shadow-emerald-900/20"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={src}
                alt={`${title} — ${category} photography`}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 transition group-hover:opacity-60" />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6 text-white">
              <span className="text-xs uppercase tracking-[0.3em] text-emerald-200">
                {category}
              </span>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="text-sm text-zinc-300">{location}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

