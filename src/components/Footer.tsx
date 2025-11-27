import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950 text-zinc-400">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-12 lg:px-0">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-white">
            Photography by Simo
          </span>
          <p className="text-sm text-zinc-500">
            Helsinki · Available worldwide · hello@photographybysimo.com
          </p>
        </div>
        <div className="flex gap-6 text-sm">
          <Link href="mailto:hello@photographybysimo.com" className="hover:text-white">
            Email
          </Link>
          <Link href="https://www.instagram.com" className="hover:text-white">
            Instagram
          </Link>
          <Link href="https://www.youtube.com" className="hover:text-white">
            YouTube
          </Link>
          <Link href="https://www.tiktok.com" className="hover:text-white">
            TikTok
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="px-6 py-6 text-center text-xs uppercase tracking-[0.3em] text-zinc-600">
          © {new Date().getFullYear()} Photography by Simo. Crafted with light.
        </p>
      </div>
    </footer>
  );
}

