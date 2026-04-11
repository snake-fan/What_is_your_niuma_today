import type {
  AnswerMap,
  Category,
  CowProfile,
  CowWeight,
  DimensionScores,
  Question,
  QuizResult,
  RankedCow,
} from '../types/quiz';

import { DIMENSION_KEYS } from '../types/quiz';
import { calculateRawDimensionScores, normalizeDimensionScores } from './scoring';

interface GenerateQuizResultOptions {
  questions: Question[];
  answers: AnswerMap;
  dimensionMax: DimensionScores;
  cowWeights: CowWeight[];
  cowProfiles: CowProfile[];
  categories: Category[];
}

const roundConfidence = (value: number) => Number(value.toFixed(1));

export const calculateCowConfidence = (
  normalizedDimensions: DimensionScores,
  cowWeight: CowWeight,
): number => {
  const weightedTotal = DIMENSION_KEYS.reduce((sum, key) => {
    return sum + normalizedDimensions[key] * cowWeight.weights[key];
  }, 0);

  const safeWeightSum =
    cowWeight.weightSum ||
    DIMENSION_KEYS.reduce((sum, key) => {
      return sum + cowWeight.weights[key];
    }, 0);

  if (safeWeightSum <= 0) {
    return 0;
  }

  return roundConfidence(weightedTotal / safeWeightSum);
};

export const rankCows = (
  normalizedDimensions: DimensionScores,
  cowWeights: CowWeight[],
  cowProfiles: CowProfile[],
  categories: Category[],
): RankedCow[] => {
  const profileMap = new Map(cowProfiles.map((profile) => [profile.id, profile]));
  const categoryMap = new Map(categories.map((category) => [category.id, category]));

  return cowWeights
    .map((cowWeight) => {
      const profile = profileMap.get(cowWeight.id) ?? null;
      const categoryIds = profile?.categoryIds ?? [];

      return {
        id: cowWeight.id,
        name: cowWeight.name,
        confidence: calculateCowConfidence(normalizedDimensions, cowWeight),
        notes: cowWeight.notes,
        profile,
        categories: categoryIds
          .map((categoryId) => categoryMap.get(categoryId))
          .filter((category): category is Category => Boolean(category)),
      };
    })
    .sort((left, right) => {
      if (right.confidence !== left.confidence) {
        return right.confidence - left.confidence;
      }

      return left.name.localeCompare(right.name, 'zh-Hans-CN');
    });
};

export const generateQuizResult = ({
  questions,
  answers,
  dimensionMax,
  cowWeights,
  cowProfiles,
  categories,
}: GenerateQuizResultOptions): QuizResult => {
  const rawDimensions = calculateRawDimensionScores(questions, answers);
  const normalizedDimensions = normalizeDimensionScores(rawDimensions, dimensionMax);
  const rankedCows = rankCows(normalizedDimensions, cowWeights, cowProfiles, categories);

  return {
    primaryCow: rankedCows[0] ?? null,
    risingCow: rankedCows[1] ?? null,
    fallingCow: rankedCows[rankedCows.length - 1] ?? null,
    rankedCows,
    rawDimensions,
    normalizedDimensions,
  };
};
