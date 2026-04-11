export const formatPercent = (value: number): string => `${Math.round(value)}%`;

export const formatQuestionProgress = (currentIndex: number, total: number): string =>
  `第 ${currentIndex + 1} / ${total} 题`;

export const withFallback = (value: string | undefined | null, fallback: string): string => {
  if (typeof value !== 'string') {
    return fallback;
  }

  const trimmed = value.trim();
  return trimmed || fallback;
};

export const listWithFallback = (items: string[], fallback: string): string[] =>
  items.length > 0 ? items : [fallback];
