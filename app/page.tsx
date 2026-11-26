import { MatchCard } from "@/components/MatchCard";
import { Match } from "@/types/match";

const MATCHES: Match[] = [
  {
    id: "m1",
    competition: "UEFA Champions League",
    homeTeam: "Real Madrid",
    awayTeam: "Manchester City",
    homeScore: 2,
    awayScore: 2,
    status: "LIVE",
    kickoffTime: "78'",
  },
  {
    id: "m2",
    competition: "Premier League",
    homeTeam: "Arsenal",
    awayTeam: "Liverpool",
    homeScore: 3,
    awayScore: 1,
    status: "FINISHED",
    kickoffTime: "FT",
  },
  {
    id: "m3",
    competition: "La Liga",
    homeTeam: "FC Barcelona",
    awayTeam: "Atletico Madrid",
    homeScore: 0,
    awayScore: 0,
    status: "UPCOMING",
    kickoffTime: "21:00 PKT",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-12 text-zinc-100">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Match Tracker
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Live scores, results, and upcoming fixtures
          </p>
        </header>

        <section className="space-y-4">
          {MATCHES.map((match) => (
            <MatchCard
              key={match.id}
              competition={match.competition}
              homeTeam={match.homeTeam}
              awayTeam={match.awayTeam}
              homeScore={match.homeScore}
              awayScore={match.awayScore}
              status={match.status}
              kickoffTime={match.kickoffTime}
            />
          ))}
        </section>
      </div>
    </main>
  );
}