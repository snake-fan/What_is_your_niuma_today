import { useState } from 'react';

import { ProgressBar } from '../components/ProgressBar';
import { QuestionCard } from '../components/QuestionCard';
import type { AnswerMap, Question } from '../types/quiz';
import { formatQuestionProgress } from '../utils/formatters';

interface SubmitQuizResult {
  success: true;
  result: unknown;
}

interface FailedSubmitQuizResult {
  success: false;
  missingCount: number;
  firstUnansweredIndex: number;
}

interface QuizPageProps {
  questions: Question[];
  answers: AnswerMap;
  currentQuestionIndex: number;
  answeredCount: number;
  completionRate: number;
  onAnswer: (questionId: string, optionKey: string) => void;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: () => SubmitQuizResult | FailedSubmitQuizResult;
}

export const QuizPage = ({
  questions,
  answers,
  currentQuestionIndex,
  answeredCount,
  completionRate,
  onAnswer,
  onNext,
  onPrevious,
  onSubmit,
}: QuizPageProps) => {
  const [warningText, setWarningText] = useState('');

  const currentQuestion = questions[currentQuestionIndex];
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const selectedOptionKey = currentQuestion ? answers[currentQuestion.id] : undefined;

  if (!currentQuestion) {
    return (
      <main className="page page--quiz">
        <section className="empty-state-card">
          <h1>题库暂时是空的</h1>
          <p>当前没有可展示的题目，请先补充 questions 数据。</p>
        </section>
      </main>
    );
  }

  const handleSelect = (optionKey: string) => {
    onAnswer(currentQuestion.id, optionKey);
    setWarningText('');
  };

  const handleSubmit = () => {
    const result = onSubmit();

    if (!result.success) {
      setWarningText(`还有 ${result.missingCount} 道题没做，已经帮你跳到第一道未完成题。`);
    }
  };

  return (
    <main className="page page--quiz">
      <section className="quiz-topbar">
        <div>
          <p className="quiz-topbar__eyebrow">测试进行中</p>
          <h1 className="quiz-topbar__title">今天的工，到底卡在哪个机制上？</h1>
        </div>
        <ProgressBar
          value={answeredCount}
          total={questions.length}
          label={`已完成 ${answeredCount} / ${questions.length}`}
          helperText="支持回退修改答案，未答完提交会自动提示"
        />
      </section>

      <div className="quiz-layout">
        <QuestionCard
          question={currentQuestion}
          selectedOptionKey={selectedOptionKey}
          questionLabel={formatQuestionProgress(currentQuestionIndex, questions.length)}
          onSelect={handleSelect}
        />

        <aside className="quiz-sidecard">
          <p className="quiz-sidecard__eyebrow">进度看板</p>
          <div className="quiz-sidecard__metric">
            <strong>{Math.round(completionRate)}%</strong>
            <span>当前完成度</span>
          </div>
          <p className="quiz-sidecard__hint">
            {selectedOptionKey
              ? '这题已经选好了，可以继续往后推进。'
              : '这题还没选。你可以先跳过，提交时我会带你回来补。'}
          </p>

          {warningText ? <p className="quiz-sidecard__warning">{warningText}</p> : null}
        </aside>
      </div>

      <div className="quiz-actions">
        <button
          type="button"
          className="button button--ghost"
          onClick={onPrevious}
          disabled={isFirstQuestion}
        >
          上一题
        </button>

        <div className="quiz-actions__right">
          {!isLastQuestion ? (
            <button type="button" className="button button--secondary" onClick={onNext}>
              {selectedOptionKey ? '下一题' : '暂时跳过'}
            </button>
          ) : null}

          <button type="button" className="button button--primary" onClick={handleSubmit}>
            {isLastQuestion ? '提交测试' : '直接提交'}
          </button>
        </div>
      </div>
    </main>
  );
};
