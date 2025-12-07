import type { KeywordItem } from '../types';

export const sortAlphabetically = (items: KeywordItem[]): KeywordItem[] => {
  return [...items].sort((a, b) =>
    a.name.localeCompare(b.name, 'pl', { sensitivity: 'base' })
  );
};


