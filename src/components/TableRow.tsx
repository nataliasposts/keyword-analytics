import type { KeywordItem } from "../types";
import { StatusBadge } from "./StatusBadge";

interface TableRowProps {
  item: KeywordItem;
  index: number;
}

export const TableRow = ({ item, index }: TableRowProps) => {
  return (
    <div
      className={`grid grid-cols-[1fr_120px_100px] gap-4 px-4 py-3 items-center border-b border-gray-100 ${
        index % 2 === 0 ? "bg-white" : "bg-gray-50"
      } hover:bg-blue-50 transition-colors`}
    >
      <div className="text-sm text-gray-900 font-medium">{item.name}</div>
      <div className="text-right text-sm font-semibold text-gray-700">
        {item.value.toFixed(2)}
      </div>
      <div className="flex justify-center">
        <StatusBadge status={item.status} />
      </div>
    </div>
  );
};

