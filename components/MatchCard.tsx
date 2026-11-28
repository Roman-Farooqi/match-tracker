import { MatchStatus } from "@/types/match";

interface MatchCardProps {
  competition: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  kickoffTime: string;
  onGoal?: (team: "home" | "away") => void;
}

export function MatchCard({
  competition,
  homeTeam,
  awayTeam,
  homeScore,
  awayScore,
  status,
  kickoffTime,
  onGoal,
}: MatchCardProps) {
  const statusStyles: Record<MatchStatus, string> = {
    LIVE: "bg-red-500/15 text-red-400 border-red-500/30",
    FINISHED: "bg-zinc-800 text-zinc-400 border-zinc-700",
    UPCOMING: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 shadow-sm transition hover:border-zinc-700">
      {/* Top Row: Competition & Status Badge */}
      <div className="mb-4 flex items-center justify-between text-xs">
        <span className="font-medium uppercase tracking-wider text-zinc-400">
          {competition}
        </span>
        <span
          className={`rounded-full border px-2.5 py-0.5 font-semibold ${statusStyles[status]}`}
        >
          {status === "LIVE" ? `● ${kickoffTime}` : status}
        </span>
      </div>

      {/* Scoreboard Row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center justify-start gap-2">
          <p className="text-lg font-semibold text-white">{homeTeam}</p>
          {status === "LIVE" && onGoal && (
            <button
              type="button"
              onClick={() => onGoal("home")}
              className="rounded border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-200 transition hover:border-emerald-500/50 hover:bg-emerald-500/20 hover:text-emerald-300"
            >
              +1
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 rounded-lg bg-zinc-950 px-4 py-2 font-mono text-xl font-bold text-white">
          <span>{status === "UPCOMING" ? "-" : homeScore}</span>
          <span className="text-zinc-600">:</span>
          <span>{status === "UPCOMING" ? "-" : awayScore}</span>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          {status === "LIVE" && onGoal && (
            <button
              type="button"
              onClick={() => onGoal("away")}
              className="rounded border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-200 transition hover:border-emerald-500/50 hover:bg-emerald-500/20 hover:text-emerald-300"
            >
              +1
            </button>
          )}
          <p className="text-lg font-semibold text-white">{awayTeam}</p>
        </div>
      </div>

      {/* Conditional Footer */}
      {status === "UPCOMING" && (
        <p className="mt-3 text-center text-xs text-zinc-400">
          Kickoff: {kickoffTime}
        </p>
      )}
    </div>
  );
}