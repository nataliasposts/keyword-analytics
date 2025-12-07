import { ITEMS_PER_PAGE } from "../constants";

interface PaginationInfoProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
}

export const PaginationInfo = ({
  currentPage,
  totalPages,
  totalItems,
}: PaginationInfoProps) => {
  if (totalItems === 0) {
    return null;
  }

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endIndex = Math.min(currentPage * ITEMS_PER_PAGE, totalItems);

  return (
    <div className="mt-4 text-center text-sm text-gray-600">
      Strona {currentPage} z {totalPages} ({startIndex} - {endIndex} z{" "}
      {totalItems})
    </div>
  );
};

