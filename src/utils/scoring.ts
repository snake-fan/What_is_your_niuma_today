import { DIMENSION_KEYS, type AnswerMap, type DimensionScores, type Question } from '../types/quiz';

export const createEmptyDimensionScores = (): DimensionScores =>
  DIMENSION_KEYS.reduce(
    (result, key) => {
      result[key] = 0;
      return result;
    },
    {} as DimensionScores,
  );

export const calculateRawDimensionScores = (
  questions: Question[],
  answers: AnswerMap,
): DimensionScores => {
  const totals = createEmptyDimensionScores();

  questions.forEach((question) => {
    const selectedOption = question.options.find((option) => option.key === answers[question.id]);

    if (!selectedOption) {
      return;
    }

    DIMENSION_KEYS.forEach((key) => {
      totals[key] += selectedOption.scores[key] ?? 0;
    });
  });

  return totals;
};

export const normalizeDimensionScores = (
  rawScores: DimensionScores,
  maxScores: DimensionScores,
): DimensionScores =>
  DIMENSION_KEYS.reduce(
    (result, key) => {
      const safeMax = maxScores[key];
      const percentage = safeMax > 0 ? (rawScores[key] / safeMax) * 100 : 0;

      result[key] = Number(Math.max(0, Math.min(100, percentage)).toFixed(1));
      return result;
    },
    {} as DimensionScores,
  );

export const countAnsweredQuestions = (questions: Question[], answers: AnswerMap): number =>
  questions.reduce((count, question) => {
    return answers[question.id] ? count + 1 : count;
  }, 0);

export const findFirstUnansweredIndex = (questions: Question[], answers: AnswerMap): number =>
  questions.findIndex((question) => !answers[question.id]);
