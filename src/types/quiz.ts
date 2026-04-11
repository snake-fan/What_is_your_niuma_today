export const DIMENSION_KEYS = ['P', 'E', 'L', 'T', 'M', 'A', 'O', 'X'] as const;

export type DimensionKey = (typeof DIMENSION_KEYS)[number];

export type DimensionScores = Record<DimensionKey, number>;

export type DimensionLabelMap = Record<DimensionKey, string>;

export type AnswerMap = Record<string, string | undefined>;

export interface QuestionOption {
  key: string;
  text: string;
  scores: Partial<Record<DimensionKey, number>>;
}

export interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
}

export interface CowProfile {
  id: string;
  name: string;
  categoryIds: string[];
  tags: string[];
  statusDescription: string;
  typicalBehaviors: string[];
  innerOs: string[];
  startWorkSuggestions: string[];
  avoidList: string[];
  oneLiner: string;
  symptoms: string[];
  behaviorPatterns: string[];
  actionButtons: string[];
  dailyTaboos: string[];
  rescuePlan: string[];
  shareText: string;
}

export interface CowWeight {
  id: string;
  name: string;
  weights: DimensionScores;
  weightSum: number;
  notes: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  coreMechanism: string;
  profileIds: string[];
  tags: string[];
}

export interface RankedCow {
  id: string;
  name: string;
  confidence: number;
  notes?: string;
  profile: CowProfile | null;
  categories: Category[];
}

export interface QuizResult {
  primaryCow: RankedCow | null;
  risingCow: RankedCow | null;
  fallingCow: RankedCow | null;
  rankedCows: RankedCow[];
  rawDimensions: DimensionScores;
  normalizedDimensions: DimensionScores;
}
