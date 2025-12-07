import type { KeywordItem, StatusFilter } from '../types';
import { MIN_SEARCH_LENGTH } from '../constants';

export const filterBySearch = (
  items: KeywordItem[],
  search: string
): KeywordItem[] => {
  if (search.length < MIN_SEARCH_LENGTH && search.length > 0) {
    return [];
  }

  if (search.length === 0) {
    return items;
  }

  return items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );
};

export const filterByStatus = (
  items: KeywordItem[],
  statusFilter: StatusFilter
): KeywordItem[] => {
  if (statusFilter === 'all') {
    return items;
  }

  return items.filter((item) => item.status === statusFilter);
};

export const filterByValueRange = (
  items: KeywordItem[],
  minValue: string,
  maxValue: string
): KeywordItem[] => {
  let result = items;

  const minVal = minValue ? parseFloat(minValue) : null;
  const maxVal = maxValue ? parseFloat(maxValue) : null;

  if (minVal !== null && !isNaN(minVal)) {
    result = result.filter((item) => item.value >= minVal);
  }

  if (maxVal !== null && !isNaN(maxVal)) {
    result = result.filter((item) => item.value <= maxVal);
  }

  return result;
};


