import { MatchCenter } from "@/components/MatchCenter";

export default function MatchesPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Match Center
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Filter live fixtures, results, and upcoming kickoffs
        </p>
      </header>

      <MatchCenter />
    </main>
  );
}