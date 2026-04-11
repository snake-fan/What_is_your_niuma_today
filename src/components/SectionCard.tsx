import type { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export const SectionCard = ({ title, subtitle, children, className }: SectionCardProps) => {
  const cardClassName = className ? `section-card ${className}` : 'section-card';

  return (
    <section className={cardClassName}>
      <header className="section-card__header">
        <div>
          <p className="section-card__eyebrow">{title}</p>
          {subtitle ? <h2 className="section-card__title">{subtitle}</h2> : null}
        </div>
      </header>
      <div className="section-card__body">{children}</div>
    </section>
  );
};
