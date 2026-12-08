export type Letter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
export type ArmId = 'a1' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6';
export type TestId = 't1' | 't2' | 't3' | 't4' | 't5';
export type CategoryId = 'visual_craft' | 'layout_hierarchy' | 'domain_fit' | 'ux_polish';

export const LETTERS: Letter[] = ['A', 'B', 'C', 'D', 'E', 'F'];
export const ARM_IDS: ArmId[] = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'];
export const TEST_IDS: TestId[] = ['t1', 't2', 't3', 't4', 't5'];
export const CATEGORY_IDS: CategoryId[] = [
  'visual_craft',
  'layout_hierarchy',
  'domain_fit',
  'ux_polish',
];

export interface CategoryRanking {
  first?: Letter | null;
  second?: Letter | null;
  third?: Letter | null;
}

export interface TestVote {
  categories: Record<CategoryId, CategoryRanking>;
  overallWinner?: Letter | null;
  overallRunnerUp?: Letter | null;
  note: string;
}

export interface QuizSubmission {
  reviewerId: string;
  reviewerName: string;
  completedAt?: string;
  overallSummary?: string;
  tests: Record<TestId, TestVote>;
}

export type WeightPreset = 'balanced_50_50' | 'equal_panel' | 'human_only' | 'ai_only';

export interface ArmScoreSummary {
  armId: ArmId;
  combinedRating: number;
  humanRating: number | null;
  aiAvgRating: number | null;
  judgeRatings: Record<string, number>;
  categoryRatings: Record<CategoryId, number>;
  humanTestWins: number;
  aiTestWins: number;
  totalTestWins: number;
  firstPlaceVotes: number;
  secondPlaceVotes: number;
  thirdPlaceVotes: number;
}

export interface CatalogViewSpec {
  id: string;
  label: string;
  file: string;
}

export interface CatalogDesignEntry {
  letter: Letter;
  views: Record<string, string>;
}

export interface CatalogTestEntry {
  id: TestId;
  code: string;
  title: string;
  subtitle: string;
  brief: string;
  primaryView: string;
  accentMode: 'light' | 'dark';
  hasSeed?: boolean;
  views: CatalogViewSpec[];
  seed?: { desktop?: string; mobile?: string } | null;
  gridUrl?: string | null;
  designs: CatalogDesignEntry[];
}

export interface CatalogCategoryEntry {
  id: CategoryId;
  label: string;
  short: string;
  description: string;
}

export interface CatalogData {
  title: string;
  categories: CatalogCategoryEntry[];
  tests: CatalogTestEntry[];
}

export interface ReviewerRosterEntry {
  id: string;
  name: string;
  short: string;
  provider: string;
  color: string;
}

export interface ArmProfile {
  id: ArmId;
  name: string;
  shortName: string;
  repo: string;
  color: string;
  r1Triggers: string;
  r2Triggers: string;
  r1r2Total: string;
  baseline?: boolean;
  notes?: string;
}

export interface AuditRunDetail {
  itemCount: number;
  candidateSkills: string[];
  candidateAutoTriggered: boolean;
  scriptsRun: string[];
  askedUserCount: number;
  stopHookHits: number;
}

export interface RevealData {
  blindMaps: Record<TestId, Record<Letter, ArmId>>;
  arms: Record<ArmId, ArmProfile>;
  runs: Record<TestId, Record<ArmId, AuditRunDetail>>;
}
