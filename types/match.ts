export type MatchStatus = "LIVE" | "FINISHED" | "UPCOMING";

export interface Match {
  id: string;
  competition: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  kickoffTime: string;
}