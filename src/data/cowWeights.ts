import rawCowWeightData from '../../json_list/niumer_weight.json';

import { DIMENSION_KEYS, type CowWeight, type DimensionScores } from '../types/quiz';

interface RawCowWeightFile {
  version: string;
  profiles: Array<{
    id: string;
    name: string;
    weights: Partial<DimensionScores>;
    weight_sum?: number;
    notes?: string;
  }>;
}

const cowWeightFile = rawCowWeightData as RawCowWeightFile;

const normalizeWeights = (weights: Partial<DimensionScores>): DimensionScores =>
  DIMENSION_KEYS.reduce(
    (result, key) => {
      result[key] = weights[key] ?? 0;
      return result;
    },
    {} as DimensionScores,
  );

export const cowWeightVersion = cowWeightFile.version;

export const cowWeights: CowWeight[] = cowWeightFile.profiles.map((profile) => {
  const weights = normalizeWeights(profile.weights);
  const weightSum =
    profile.weight_sum ??
    DIMENSION_KEYS.reduce((sum, key) => {
      return sum + weights[key];
    }, 0);

  return {
    id: profile.id,
    name: profile.name,
    weights,
    weightSum,
    notes: profile.notes ?? '',
  };
});

export const cowWeightMap = new Map(cowWeights.map((profile) => [profile.id, profile]));
