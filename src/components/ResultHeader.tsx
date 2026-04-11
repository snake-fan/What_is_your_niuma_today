import { formatPercent } from '../utils/formatters';
import type { RankedCow } from '../types/quiz';

interface ResultHeaderProps {
  primaryCow: RankedCow | null;
  risingCow: RankedCow | null;
  fallingCow: RankedCow | null;
}

const ResultBadge = ({
  label,
  cow,
  tone,
}: {
  label: string;
  cow: RankedCow | null;
  tone: 'primary' | 'soft' | 'muted';
}) => {
  return (
    <article className={`result-badge result-badge--${tone}`}>
      <p className="result-badge__label">{label}</p>
      <h3 className="result-badge__name">{cow?.name ?? '暂无结果'}</h3>
      <p className="result-badge__copy">
        {cow?.profile?.oneLiner ?? cow?.notes ?? '这只牛马资料还在补，先看维度分布和排行。'}
      </p>
      <strong className="result-badge__score">
        {cow ? formatPercent(cow.confidence) : '--'}
      </strong>
    </article>
  );
};

export const ResultHeader = ({ primaryCow, risingCow, fallingCow }: ResultHeaderProps) => {
  return (
    <section className="result-hero">
      <div className="result-hero__headline">
        <p className="result-hero__eyebrow">今日牛马报告</p>
        <h1 className="result-hero__title">
          {primaryCow?.name ?? '未命名牛马'}，这大概就是你今天最像的开工形态
        </h1>
        <p className="result-hero__description">
          先别急着给自己扣“拖延”的帽子。你更像是卡在了某种启动机制上，主牛马只是今天最强的那一股。
        </p>
      </div>
      <div className="result-hero__grid">
        <ResultBadge label="主牛马" cow={primaryCow} tone="primary" />
        <ResultBadge label="上升牛马" cow={risingCow} tone="soft" />
        <ResultBadge label="下降牛马" cow={fallingCow} tone="muted" />
      </div>
    </section>
  );
};
