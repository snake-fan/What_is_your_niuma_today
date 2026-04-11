import { useReducer } from 'react';

import { categories } from '../data/categories';
import { cowProfiles } from '../data/cowProfiles';
import { cowWeights } from '../data/cowWeights';
import { dimensionMax } from '../data/dimensionMax';
import { questions } from '../data/questions';
import type { AnswerMap, QuizResult } from '../types/quiz';
import { generateQuizResult } from '../utils/ranking';
import { countAnsweredQuestions, findFirstUnansweredIndex } from '../utils/scoring';

type ViewMode = 'home' | 'quiz' | 'result';

interface QuizSessionState {
  view: ViewMode;
  answers: AnswerMap;
  currentQuestionIndex: number;
  result: QuizResult | null;
}

type QuizSessionAction =
  | { type: 'START' }
  | { type: 'ANSWER'; questionId: string; optionKey: string }
  | { type: 'NEXT'; total: number }
  | { type: 'PREVIOUS' }
  | { type: 'GO_TO_QUESTION'; index: number }
  | { type: 'SHOW_RESULT'; result: QuizResult }
  | { type: 'RESTART' }
  | { type: 'BACK_HOME' };

const initialState: QuizSessionState = {
  view: 'home',
  answers: {},
  currentQuestionIndex: 0,
  result: null,
};

const quizSessionReducer = (
  state: QuizSessionState,
  action: QuizSessionAction,
): QuizSessionState => {
  switch (action.type) {
    case 'START':
      return {
        ...initialState,
        view: 'quiz',
      };
    case 'ANSWER':
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.questionId]: action.optionKey,
        },
      };
    case 'NEXT':
      return {
        ...state,
        currentQuestionIndex: Math.min(state.currentQuestionIndex + 1, action.total - 1),
      };
    case 'PREVIOUS':
      return {
        ...state,
        currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
      };
    case 'GO_TO_QUESTION':
      return {
        ...state,
        currentQuestionIndex: action.index,
      };
    case 'SHOW_RESULT':
      return {
        ...state,
        view: 'result',
        result: action.result,
      };
    case 'RESTART':
      return {
        ...initialState,
        view: 'quiz',
      };
    case 'BACK_HOME':
      return initialState;
    default:
      return state;
  }
};

export const useQuizSession = () => {
  const [state, dispatch] = useReducer(quizSessionReducer, initialState);

  const answeredCount = countAnsweredQuestions(questions, state.answers);
  const completionRate = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;
  const currentQuestion = questions[state.currentQuestionIndex] ?? questions[0] ?? null;

  const startQuiz = () => {
    dispatch({ type: 'START' });
  };

  const answerQuestion = (questionId: string, optionKey: string) => {
    dispatch({ type: 'ANSWER', questionId, optionKey });
  };

  const goToNextQuestion = () => {
    dispatch({ type: 'NEXT', total: questions.length });
  };

  const goToPreviousQuestion = () => {
    dispatch({ type: 'PREVIOUS' });
  };

  const goToQuestion = (index: number) => {
    dispatch({ type: 'GO_TO_QUESTION', index });
  };

  const submitQuiz = () => {
    const firstUnansweredIndex = findFirstUnansweredIndex(questions, state.answers);

    if (firstUnansweredIndex !== -1) {
      dispatch({ type: 'GO_TO_QUESTION', index: firstUnansweredIndex });

      return {
        success: false as const,
        missingCount: questions.length - answeredCount,
        firstUnansweredIndex,
      };
    }

    const result = generateQuizResult({
      questions,
      answers: state.answers,
      dimensionMax,
      cowWeights,
      cowProfiles,
      categories,
    });

    dispatch({ type: 'SHOW_RESULT', result });

    return {
      success: true as const,
      result,
    };
  };

  const restartQuiz = () => {
    dispatch({ type: 'RESTART' });
  };

  const backHome = () => {
    dispatch({ type: 'BACK_HOME' });
  };

  return {
    ...state,
    currentQuestion,
    answeredCount,
    completionRate,
    startQuiz,
    answerQuestion,
    goToNextQuestion,
    goToPreviousQuestion,
    goToQuestion,
    submitQuiz,
    restartQuiz,
    backHome,
  };
};
