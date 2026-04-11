import type { Question } from '../types/quiz';
import { OptionButton } from './OptionButton';

interface QuestionCardProps {
  question: Question;
  selectedOptionKey?: string;
  questionLabel: string;
  onSelect: (optionKey: string) => void;
}

export const QuestionCard = ({
  question,
  selectedOptionKey,
  questionLabel,
  onSelect,
}: QuestionCardProps) => {
  return (
    <section className="question-card">
      <div className="question-card__meta">
        <span className="question-card__index">{questionLabel}</span>
        <span className="question-card__hint">单选，可回退修改</span>
      </div>
      <h2 className="question-card__title">{question.text}</h2>
      <div className="question-card__options">
        {question.options.map((option) => (
          <OptionButton
            key={option.key}
            optionKey={option.key}
            text={option.text}
            isSelected={selectedOptionKey === option.key}
            onClick={() => onSelect(option.key)}
          />
        ))}
      </div>
    </section>
  );
};
