import type { DimensionScores } from '../types/quiz';

// 根据当前 24 题题库逐题取每题各维最大值后汇总得到，后续替换题库时同步更新即可。
export const dimensionMax: DimensionScores = {
  P: 23,
  E: 35,
  L: 15,
  T: 18,
  M: 18,
  A: 29,
  O: 33,
  X: 16,
};
