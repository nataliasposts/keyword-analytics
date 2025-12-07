import { useMemo } from "react";
import type { KeywordItem, StatusFilter } from "../types";
import {
  filterBySearch,
  filterByStatus,
  filterByValueRange,
} from "../utils/filtering";
import { sortAlphabetically } from "../utils/sorting";

export const useFilteredData = (
  data: KeywordItem[],
  search: string,
  statusFilter: StatusFilter,
  minValue: string,
  maxValue: string
): KeywordItem[] => {
  return useMemo(() => {
    // Search filter
    let result = filterBySearch(data, search);

    // Status filter
    result = filterByStatus(result, statusFilter);

    // Value range filter
    result = filterByValueRange(result, minValue, maxValue);

    // Sort alphabetically
    return sortAlphabetically(result);
  }, [data, search, statusFilter, minValue, maxValue]);
};
