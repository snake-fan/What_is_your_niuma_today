import type { Category, RankedCow } from '../types/quiz';
import { listWithFallback, withFallback } from '../utils/formatters';

interface CowProfileCardProps {
  cow: RankedCow | null;
}

const BulletList = ({ items }: { items: string[] }) => {
  return (
    <ul className="bullet-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
};

const CategoryChips = ({ categories }: { categories: Category[] }) => {
  if (!categories.length) {
    return null;
  }

  return (
    <div className="category-chips">
      {categories.map((category) => (
        <span key={category.id} className="category-chip">
          {category.name}
        </span>
      ))}
    </div>
  );
};

export const CowProfileCard = ({ cow }: CowProfileCardProps) => {
  if (!cow) {
    return (
      <section className="profile-card">
        <p className="empty-state">牛马资料暂时还没生成出来，先看看维度图和排行。</p>
      </section>
    );
  }

  const profile = cow.profile;

  return (
    <section className="profile-card">
      <div className="profile-card__hero">
        <div>
          <p className="profile-card__eyebrow">牛马详情</p>
          <h2 className="profile-card__title">{cow.name}</h2>
          <p className="profile-card__summary">
            {withFallback(profile?.oneLiner, '这只牛马今天只想先保住体面，再考虑开工。')}
          </p>
          <CategoryChips categories={cow.categories} />
        </div>
        <div className="tag-list">
          {listWithFallback(profile?.tags ?? [], '暂无标签').map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="profile-card__grid">
        <article className="detail-panel detail-panel--wide">
          <h3>状态描述</h3>
          <p>{withFallback(profile?.statusDescription, '今天的你属于“知道该做，但系统还没真正点亮”的状态。')}</p>
        </article>

        <article className="detail-panel">
          <h3>症状</h3>
          <BulletList items={listWithFallback(profile?.symptoms ?? [], '症状暂未录入')} />
        </article>

        <article className="detail-panel">
          <h3>行为模式</h3>
          <BulletList
            items={listWithFallback(profile?.behaviorPatterns ?? [], '行为模式暂未录入')}
          />
        </article>

        <article className="detail-panel">
          <h3>开工按钮</h3>
          <BulletList
            items={listWithFallback(profile?.actionButtons ?? [], '先把任务切到能动手的第一步')}
          />
        </article>

        <article className="detail-panel">
          <h3>今日禁忌</h3>
          <BulletList items={listWithFallback(profile?.dailyTaboos ?? [], '不要继续空转内耗')} />
        </article>

        <article className="detail-panel detail-panel--wide">
          <h3>急救方案</h3>
          <BulletList items={listWithFallback(profile?.rescuePlan ?? [], '先做一个 10 分钟能结束的小动作。')} />
        </article>

        <article className="detail-panel">
          <h3>典型表现</h3>
          <BulletList
            items={listWithFallback(profile?.typicalBehaviors ?? [], '典型表现暂未录入')}
          />
        </article>

        <article className="detail-panel">
          <h3>内心 OS</h3>
          <BulletList items={listWithFallback(profile?.innerOs ?? [], '我知道该做，但先让我缓两分钟。')} />
        </article>

        <article className="detail-panel">
          <h3>开工方式建议</h3>
          <BulletList
            items={listWithFallback(profile?.startWorkSuggestions ?? [], '把任务降级到能立刻点开的程度')}
          />
        </article>

        <article className="detail-panel">
          <h3>避免事项</h3>
          <BulletList items={listWithFallback(profile?.avoidList ?? [], '不要继续给自己加戏')} />
        </article>

        <article className="detail-panel detail-panel--wide detail-panel--accent">
          <h3>分享文案</h3>
          <p>{withFallback(profile?.shareText, `测出来我是 ${cow.name}，今天开不了工不是懒，是启动系统真的歪了。`)}</p>
        </article>
      </div>
    </section>
  );
};
