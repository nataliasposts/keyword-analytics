import type { StatusFilter } from "../types";
import { STATUS_OPTIONS } from "../constants";

interface FiltersProps {
  statusFilter: StatusFilter;
  minValue: string;
  maxValue: string;
  onStatusChange: (status: StatusFilter) => void;
  onMinValueChange: (value: string) => void;
  onMaxValueChange: (value: string) => void;
  onClear: () => void;
}

export const Filters = ({
  statusFilter,
  minValue,
  maxValue,
  onStatusChange,
  onMinValueChange,
  onMaxValueChange,
  onClear,
}: FiltersProps) => {
  const hasActiveFilters =
    statusFilter !== "all" || minValue !== "" || maxValue !== "";

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all bg-white"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Min wartość
          </label>
          <input
            type="number"
            value={minValue}
            onChange={(e) => onMinValueChange(e.target.value)}
            placeholder="Min wartość"
            step="0.01"
            min="0"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Max wartość
          </label>
          <input
            type="number"
            value={maxValue}
            onChange={(e) => onMaxValueChange(e.target.value)}
            placeholder="Max wartość"
            step="0.01"
            min="0"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
          />
        </div>
      </div>

      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Wyczyść filtry
        </button>
      )}
    </>
  );
};

