import Link from "next/link";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400/90 text-lg font-black text-slate-950 shadow-lg shadow-amber-400/20">
            WS
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide text-white">
              Daily Word Search
            </div>
            <div className="text-xs text-slate-400">
              Mobile-first puzzle app
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/"
            className="rounded-full border border-white/10 px-3 py-2 text-slate-200 transition hover:border-white/20 hover:bg-white/5"
          >
            Today
          </Link>
          <Link
            href="/previous"
            className="rounded-full border border-white/10 px-3 py-2 text-slate-200 transition hover:border-white/20 hover:bg-white/5"
          >
            Previous days
          </Link>
        </nav>
      </div>
    </header>
  );
}