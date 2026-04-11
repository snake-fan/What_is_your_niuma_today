interface HomePageProps {
  onStart: () => void;
}

export const HomePage = ({ onStart }: HomePageProps) => {
  return (
    <main className="page page--home">
      <section className="home-entry">
        <div className="home-entry__card">
          <p className="home-entry__eyebrow">当代开工精神状态识别器</p>
          <h1 className="home-entry__title">牛马测试</h1>
          <p className="home-entry__subtitle">测一下你今天为什么开不了工。</p>

          <div className="home-entry__actions">
            <button type="button" className="button button--primary" onClick={onStart}>
              开始测试
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
