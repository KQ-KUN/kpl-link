export type PlayerTier = "popular" | "normal" | "hardcore";
export type Difficulty = "beginner" | "standard" | "hard" | "archive";

export interface LinkPlayer {
  id: string;
  name: string;
  aliases: string[];
  avatar: string;
  positions: string[];
  recentTeamId: string;
  recentTeamName: string;
  active: boolean;
  debutYear: number | null;
  totalGames: number;
  tier: PlayerTier;
}

export interface LinkEvidence {
  teamId: string;
  teamName: string;
  seasonId: string;
  seasonName: string;
  provider?: string;
  sourceUrls?: string[];
  gamesTogether?: number;
}

export interface GraphStats {
  playerCount: number;
  edgeCount: number;
  componentCount: number;
  largestComponent: number;
  isolatedPlayers: number;
  averageDegree: number;
  diameter: number;
  distanceDistribution: Record<string, number>;
}

export interface PlayersData {
  schemaVersion: number;
  dataVersion: string;
  source: string;
  players: LinkPlayer[];
}

export interface LinkGraphData {
  schemaVersion: number;
  dataVersion: string;
  rule: string;
  adjacency: Record<string, string[]>;
  evidence?: Record<string, LinkEvidence[]>;
  latestYear?: Record<string, number | null>;
  stats: GraphStats;
  sourceAudit?: {
    attributionRecords: number;
    unmappedRecords: number;
    unmappedReason: string;
    registeredRoster?: {
      seasonId: string;
      teams: number;
      players: number;
      teammatePairs: number;
      sourceUrl: string;
    };
    historical?: {
      events: number;
      matches: number;
      missingLineups: number;
      reviewedIdentities: number;
      teammatePairs: number;
      excludedIdentities: Array<{ providerId: string; names: string[] }>;
      complete: boolean;
      provider: string;
    };
  };
}

export interface BrokenSegment {
  index: number;
  from: string;
  to: string;
}

export interface PathValidation {
  valid: boolean;
  brokenSegments: BrokenSegment[];
}

export interface Question {
  startId: string;
  targetId: string;
  distance: number;
  difficulty: Difficulty;
}
