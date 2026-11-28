"use client";

import { useState, useEffect } from "react";
import { MatchCard } from "@/components/MatchCard";
import { Match, MatchStatus } from "@/types/match";

const INITIAL_MATCHES: Match[] = [
  {
    id: "m1",
    competition: "UEFA Champions League",
    homeTeam: "Real Madrid",
    awayTeam: "Manchester City",
    homeScore: 2,
    awayScore: 2,
    status: "LIVE",
    kickoffTime: "84'",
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

type FilterOption = "ALL" | MatchStatus;

const FILTER_TABS: FilterOption[] = ["ALL", "LIVE", "FINISHED", "UPCOMING"];

export default function HomePage() {
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");
  const [isClockRunning, setIsClockRunning] = useState<boolean>(true);

  // Derived state: computed cleanly on every render without extra useState
  const liveCount = matches.filter((m) => m.status === "LIVE").length;
  const filteredMatches =
    activeFilter === "ALL"
      ? matches
      : matches.filter((m) => m.status === activeFilter);

  // Effect 1: Simulate live match clock ticking every 3 seconds
  useEffect(() => {
    if (!isClockRunning) return;

    const intervalId = setInterval(() => {
      setMatches((prevMatches) =>
        prevMatches.map((match) => {
          if (match.status !== "LIVE") return match;

          const currentMinute = parseInt(match.kickoffTime, 10) || 0;
          const nextMinute = currentMinute + 1;

          if (nextMinute >= 90) {
            return { ...match, status: "FINISHED", kickoffTime: "FT" };
          }

          return { ...match, kickoffTime: `${nextMinute}'` };
        })
      );
    }, 3000);

    // Cleanup prevents duplicate intervals on re-render or unmount
    return () => clearInterval(intervalId);
  }, [isClockRunning]);

  // Effect 2: Sync external browser tab title whenever liveCount changes
  useEffect(() => {
    document.title =
      liveCount > 0 ? `(${liveCount} LIVE) Match Tracker` : "Match Tracker";
  }, [liveCount]);

  // Immutable score update handler passed down to MatchCard
  const handleGoal = (matchId: string, team: "home" | "away") => {
    setMatches((prevMatches) =>
      prevMatches.map((match) => {
        if (match.id !== matchId) return match;
        return {
          ...match,
          homeScore: team === "home" ? match.homeScore + 1 : match.homeScore,
          awayScore: team === "away" ? match.awayScore + 1 : match.awayScore,
        };
      })
    );
  };

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-12 text-zinc-100">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Match Tracker
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Live scores, results, and upcoming fixtures
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsClockRunning((prev) => !prev)}
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            {isClockRunning ? "⏸ Pause Clock" : "▶ Resume Clock"}
          </button>
        </header>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-white text-zinc-950"
                    : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Match List */}
        <section className="space-y-4">
          {filteredMatches.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-800 p-8 text-center text-sm text-zinc-500">
              No matches found for &ldquo;{activeFilter}&rdquo;.
            </div>
          ) : (
            filteredMatches.map((match) => (
              <MatchCard
                key={match.id}
                competition={match.competition}
                homeTeam={match.homeTeam}
                awayTeam={match.awayTeam}
                homeScore={match.homeScore}
                awayScore={match.awayScore}
                status={match.status}
                kickoffTime={match.kickoffTime}
                onGoal={(team) => handleGoal(match.id, team)}
              />
            ))
          )}
        </section>
      </div>
    </main>
  );
}