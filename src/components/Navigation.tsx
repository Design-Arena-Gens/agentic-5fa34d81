import Link from "next/link";

const links = [
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#testimonials", label: "Stories" },
  { href: "#book", label: "Book" },
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/15 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-12 lg:px-0">
        <Link
          href="#top"
          className="text-lg font-semibold tracking-[0.35em] text-white"
        >
          SIMO
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-200 sm:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="transition hover:text-emerald-200"
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="#book"
          className="hidden rounded-full border border-emerald-300/80 px-5 py-2 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-400 hover:text-zinc-950 sm:block"
        >
          Check Availability
        </Link>
      </div>
    </header>
  );
}

