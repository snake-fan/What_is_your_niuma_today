import rawQuestionData from '../../json_list/test_v_1.json';

import { DIMENSION_KEYS, type DimensionKey, type DimensionLabelMap, type Question } from '../types/quiz';

interface RawQuestionFile {
  version: string;
  dimensions: Record<DimensionKey, string>;
  questions: Array<{
    id: string;
    text: string;
    options: Array<{
      key: string;
      text: string;
      scores: Partial<Record<DimensionKey, number>>;
    }>;
  }>;
}

const questionFile = rawQuestionData as RawQuestionFile;

export const questionBankVersion = questionFile.version;

export const dimensionLabels: DimensionLabelMap = DIMENSION_KEYS.reduce(
  (labels, key) => {
    labels[key] = questionFile.dimensions[key] ?? key;
    return labels;
  },
  {} as DimensionLabelMap,
);

export const questions: Question[] = questionFile.questions.map((question) => ({
  id: question.id,
  text: question.text,
  options: question.options.map((option) => ({
    key: option.key,
    text: option.text,
    scores: DIMENSION_KEYS.reduce(
      (scores, key) => {
        if (typeof option.scores[key] === 'number') {
          scores[key] = option.scores[key];
        }

        return scores;
      },
      {} as Partial<Record<DimensionKey, number>>,
    ),
  })),
}));
