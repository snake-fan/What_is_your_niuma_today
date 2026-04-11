import { useEffect, useState } from 'react';

import { CowProfileCard } from '../components/CowProfileCard';
import { DimensionChart } from '../components/DimensionChart';
import { RankingList } from '../components/RankingList';
import { ResultHeader } from '../components/ResultHeader';
import { SectionCard } from '../components/SectionCard';
import type { QuizResult } from '../types/quiz';

interface ResultPageProps {
  result: QuizResult | null;
  onRestart: () => void;
  onBackHome: () => void;
}

export const ResultPage = ({ result, onRestart, onBackHome }: ResultPageProps) => {
  const [selectedCowId, setSelectedCowId] = useState(result?.primaryCow?.id ?? '');

  useEffect(() => {
    setSelectedCowId(result?.primaryCow?.id ?? '');
  }, [result?.primaryCow?.id]);

  if (!result || !result.primaryCow) {
    return (
      <main className="page page--result">
        <section className="empty-state-card">
          <h1>结果还没出来</h1>
          <p>你可以先返回首页重新开始，或者检查题库和权重数据是否完整。</p>
          <div className="empty-state-card__actions">
            <button type="button" className="button button--ghost" onClick={onBackHome}>
              返回首页
            </button>
            <button type="button" className="button button--primary" onClick={onRestart}>
              重新测试
            </button>
          </div>
        </section>
      </main>
    );
  }

  const selectedCow =
    result.rankedCows.find((cow) => cow.id === selectedCowId) ?? result.primaryCow;
  const topFiveCows = result.rankedCows.slice(0, 5);

  return (
    <main className="page page--result">
      <ResultHeader
        primaryCow={result.primaryCow}
        risingCow={result.risingCow}
        fallingCow={result.fallingCow}
      />

      <section className="result-actions">
        <button type="button" className="button button--ghost" onClick={onBackHome}>
          返回首页
        </button>
        <button type="button" className="button button--primary" onClick={onRestart}>
          重新测试
        </button>
      </section>

      <section className="result-grid">
        <SectionCard title="8 维状态分布" subtitle="先看你今天是怎么卡住的">
          <DimensionChart scores={result.normalizedDimensions} />
        </SectionCard>

        <SectionCard
          title="高置信度排行"
          subtitle="前 5 名牛马"
          className="section-card--compact"
        >
          <RankingList
            items={topFiveCows}
            activeCowId={selectedCow.id}
            onSelect={setSelectedCowId}
          />
        </SectionCard>
      </section>

      <CowProfileCard cow={selectedCow} />
    </main>
  );
};
