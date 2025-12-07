export type KeywordStatus = "active" | "paused";

export interface KeywordItem {
  id: number;
  name: string;
  value: number;
  status: KeywordStatus;
}

export type StatusFilter = "all" | KeywordStatus;

export interface FilterState {
  search: string;
  status: StatusFilter;
  minValue: string;
  maxValue: string;
}

