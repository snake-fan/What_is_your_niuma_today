import type { RankedCow } from '../types/quiz';
import { formatPercent } from '../utils/formatters';

interface RankingListProps {
  items: RankedCow[];
  activeCowId?: string;
  onSelect: (cowId: string) => void;
}

export const RankingList = ({ items, activeCowId, onSelect }: RankingListProps) => {
  return (
    <div className="ranking-list">
      {items.map((item, index) => {
        const isActive = item.id === activeCowId;

        return (
          <button
            key={item.id}
            type="button"
            className={isActive ? 'ranking-item ranking-item--active' : 'ranking-item'}
            onClick={() => onSelect(item.id)}
          >
            <div className="ranking-item__left">
              <span className="ranking-item__rank">#{index + 1}</span>
              <div>
                <strong className="ranking-item__name">{item.name}</strong>
                <p className="ranking-item__copy">
                  {item.profile?.oneLiner ?? item.notes ?? '这只牛马今天也在路上。'}
                </p>
              </div>
            </div>
            <strong className="ranking-item__score">{formatPercent(item.confidence)}</strong>
          </button>
        );
      })}
    </div>
  );
};
