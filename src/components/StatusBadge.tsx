import type { KeywordStatus } from "../types";

interface StatusBadgeProps {
  status: KeywordStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const isActive = status === "active";
  const label = isActive ? "Aktywny" : "Wstrzymany";

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${
        isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}
    >
      {label}
    </span>
  );
};

