interface HomePageProps {
  questionCount: number;
  cowCount: number;
  categoryCount: number;
  onStart: () => void;
}

const highlights = [
  '不测人格，只测今天为什么开不了工',
  '先算 8 维状态分布，再匹配 32 种牛马形态',
  '结果页会给到开工按钮、今日禁忌和急救方案',
];

export const HomePage = ({
  questionCount,
  cowCount,
  categoryCount,
  onStart,
}: HomePageProps) => {
  return (
    <main className="page page--home">
      <section className="hero">
        <div className="hero__copy">
          <p className="hero__eyebrow">当代开工精神状态识别器</p>
          <h1 className="hero__title">牛马测试</h1>
          <p className="hero__subtitle">
            这不是传统人格测试，也不是温柔鸡汤问卷。它更像一个带点梗感的状态扫描器，专门回答：
            你今天到底为什么开不了工。
          </p>

          <div className="hero__actions">
            <button type="button" className="button button--primary" onClick={onStart}>
              开始测试
            </button>
            <span className="hero__note">全程单页完成，支持回退修改答案</span>
          </div>
        </div>

        <aside className="hero-panel">
          <div className="hero-panel__stats">
            <article className="stat-card">
              <strong>{questionCount}</strong>
              <span>道场景题</span>
            </article>
            <article className="stat-card">
              <strong>8</strong>
              <span>维开工画像</span>
            </article>
            <article className="stat-card">
              <strong>{cowCount}</strong>
              <span>种牛马状态</span>
            </article>
            <article className="stat-card">
              <strong>{categoryCount}</strong>
              <span>类机制分组</span>
            </article>
          </div>

          <div className="quote-card">
            <p className="quote-card__label">今日问题</p>
            <blockquote>
              “你不是不想干活，你可能只是被任务威压、环境噪音、低电量或者输出堵塞按在地上。”
            </blockquote>
          </div>
        </aside>
      </section>

      <section className="feature-grid">
        {highlights.map((item, index) => (
          <article key={item} className="feature-card">
            <span className="feature-card__index">0{index + 1}</span>
            <p>{item}</p>
          </article>
        ))}
      </section>
    </main>
  );
};
