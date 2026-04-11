import { dimensionLabels } from '../data/questions';
import type { DimensionScores } from '../types/quiz';
import { DIMENSION_KEYS } from '../types/quiz';
import { formatPercent } from '../utils/formatters';

interface DimensionChartProps {
  scores: DimensionScores;
}

export const DimensionChart = ({ scores }: DimensionChartProps) => {
  return (
    <div className="dimension-chart">
      {DIMENSION_KEYS.map((key) => (
        <div key={key} className="dimension-chart__row">
          <div className="dimension-chart__label-group">
            <span className="dimension-chart__key">{key}</span>
            <span className="dimension-chart__label">{dimensionLabels[key]}</span>
          </div>
          <div className="dimension-chart__track" aria-hidden="true">
            <span className="dimension-chart__fill" style={{ width: `${scores[key]}%` }} />
          </div>
          <strong className="dimension-chart__value">{formatPercent(scores[key])}</strong>
        </div>
      ))}
    </div>
  );
};
