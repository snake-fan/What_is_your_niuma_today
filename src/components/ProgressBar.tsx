import { formatPercent } from '../utils/formatters';

interface ProgressBarProps {
  value: number;
  total: number;
  label: string;
  helperText?: string;
}

export const ProgressBar = ({ value, total, label, helperText }: ProgressBarProps) => {
  const percentage = total > 0 ? Math.max(0, Math.min(100, (value / total) * 100)) : 0;

  return (
    <div className="progress-card">
      <div className="progress-card__top">
        <div>
          <p className="progress-card__label">{label}</p>
          {helperText ? <p className="progress-card__helper">{helperText}</p> : null}
        </div>
        <strong className="progress-card__value">{formatPercent(percentage)}</strong>
      </div>
      <div className="progress-bar" aria-hidden="true">
        <span className="progress-bar__fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
};
