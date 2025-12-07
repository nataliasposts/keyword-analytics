import { useState, useEffect, useMemo } from "react";
import type { KeywordItem, StatusFilter } from "../types";
import { useDebounce } from "../hooks/useDebounce";
import { useFilteredData } from "../hooks/useFilteredData";
import { ITEMS_PER_PAGE, MIN_SEARCH_LENGTH } from "../constants";
import { sortAlphabetically } from "../utils/sorting";
import { SearchInput } from "./SearchInput";
import { Filters } from "./Filters";
import { TableRow } from "./TableRow";
import { Pagination } from "./Pagination";
import { PaginationInfo } from "./PaginationInfo";
import { generateData } from "../api/mockData";

export const KeywordsTable = () => {
  const [data, setData] = useState<KeywordItem[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [minValue, setMinValue] = useState("");
  const [maxValue, setMaxValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebounce(search, 300);
  const effectiveSearch =
    debouncedSearch.length === 0 || debouncedSearch.length >= MIN_SEARCH_LENGTH
      ? debouncedSearch
      : "";

  useEffect(() => {
    const rawData = generateData();
    const sortedData = sortAlphabetically(rawData);
    setData(sortedData);
  }, []);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, minValue, maxValue, effectiveSearch]);

  const filteredData = useFilteredData(
    data,
    effectiveSearch,
    statusFilter,
    minValue,
    maxValue
  );

  // Paginate filtered data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const handleClearFilters = () => {
    setStatusFilter("all");
    setMinValue("");
    setMaxValue("");
  };

  return (
    <div className="mt-[50px] mb-[30px]">
      <div className="mb-6 space-y-4">
        <h2 className="text-xl font-bold text-gray-900">
          Słowa Kluczowe ({filteredData.length} z {data.length})
        </h2>
        <SearchInput value={search} onChange={setSearch} />
        <Filters
          statusFilter={statusFilter}
          minValue={minValue}
          maxValue={maxValue}
          onStatusChange={setStatusFilter}
          onMinValueChange={setMinValue}
          onMaxValueChange={setMaxValue}
          onClear={handleClearFilters}
        />
      </div>

      <div className="flex justify-center">
        <div className="w-full">
          <div className="grid grid-cols-[1fr_120px_100px] gap-4 px-4 py-3 bg-gray-50 font-semibold text-xs text-gray-600 border-b-2 border-gray-200">
            <div>SŁOWO KLUCZOWE</div>
            <div className="text-right">WARTOŚĆ</div>
            <div className="text-center">STATUS</div>
          </div>

          <div className="flex flex-col">
            {paginatedData.length === 0 ? (
              <div className="px-4 py-12 text-center text-gray-500">
                {search.length > 0 && search.length < MIN_SEARCH_LENGTH
                  ? `Wpisz minimum ${MIN_SEARCH_LENGTH} znaki`
                  : "Brak wyników"}
              </div>
            ) : (
              paginatedData.map((item, index) => (
                <TableRow key={item.id} item={item} index={index} />
              ))
            )}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
          <PaginationInfo
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredData.length}
          />
        </div>
      </div>
    </div>
  );
};
