import Link from "next/link";
import { MatchCard } from "@/components/MatchCard";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      {/* Hero Section */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
          Season 2026/27 Live
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Every goal, fixture, and club table in one place.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
          Follow real-time match clocks, filter results across top European
          competitions, and track club form.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/matches"
            className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            Open Match Center
          </Link>
          <Link
            href="/teams"
            className="rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-white"
          >
            Browse Teams
          </Link>
        </div>
      </section>

      {/* Featured Match Preview */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Featured Match</h2>
          <Link
            href="/matches"
            className="text-xs font-medium text-emerald-400 hover:underline"
          >
            View all matches &rarr;
          </Link>
        </div>

        <MatchCard
          competition="UEFA Champions League"
          homeTeam="Real Madrid"
          awayTeam="Manchester City"
          homeScore={2}
          awayScore={2}
          status="LIVE"
          kickoffTime="84'"
        />
      </section>
    </main>
  );
}