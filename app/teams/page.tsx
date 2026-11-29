import { Team } from "@/types/team";

const TEAMS: Team[] = [
  {
    id: "t1",
    name: "Real Madrid",
    shortName: "RMA",
    league: "La Liga",
    stadium: "Santiago Bernabeu",
    played: 14,
    won: 11,
    drawn: 2,
    lost: 1,
    points: 35,
  },
  {
    id: "t2",
    name: "Manchester City",
    shortName: "MCI",
    league: "Premier League",
    stadium: "Etihad Stadium",
    played: 14,
    won: 10,
    drawn: 3,
    lost: 1,
    points: 33,
  },
  {
    id: "t3",
    name: "Arsenal",
    shortName: "ARS",
    league: "Premier League",
    stadium: "Emirates Stadium",
    played: 14,
    won: 10,
    drawn: 2,
    lost: 2,
    points: 32,
  },
  {
    id: "t4",
    name: "FC Barcelona",
    shortName: "BAR",
    league: "La Liga",
    stadium: "Camp Nou",
    played: 14,
    won: 10,
    drawn: 1,
    lost: 3,
    points: 31,
  },
];

export default function TeamsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Teams</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Tracked clubs, home venues, and current season records
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {TEAMS.map((team) => (
          <div
            key={team.id}
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                  {team.league}
                </span>
                <h2 className="mt-1 text-xl font-bold text-white">
                  {team.name}
                </h2>
                <p className="text-xs text-zinc-400">{team.stadium}</p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-950 font-mono text-sm font-bold text-white">
                {team.shortName}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-5 divide-x divide-zinc-800 rounded-lg bg-zinc-950 py-2.5 text-center text-xs">
              <div>
                <p className="text-zinc-500">MP</p>
                <p className="mt-0.5 font-semibold text-zinc-200">{team.played}</p>
              </div>
              <div>
                <p className="text-zinc-500">W</p>
                <p className="mt-0.5 font-semibold text-emerald-400">{team.won}</p>
              </div>
              <div>
                <p className="text-zinc-500">D</p>
                <p className="mt-0.5 font-semibold text-zinc-300">{team.drawn}</p>
              </div>
              <div>
                <p className="text-zinc-500">L</p>
                <p className="mt-0.5 font-semibold text-red-400">{team.lost}</p>
              </div>
              <div>
                <p className="text-zinc-500">PTS</p>
                <p className="mt-0.5 font-bold text-white">{team.points}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}