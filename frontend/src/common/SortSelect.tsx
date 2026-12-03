import { ChevronDown } from "lucide-react";
import type { SortSelectProps } from "../types/Common";
import { SORT_OPTIONS } from "../utils/productFilters";

const SortSelect = ({ value, onChange }: SortSelectProps) => {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="whitespace-nowrap text-muted">Sort by</span>
      <span className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 cursor-pointer appearance-none rounded-full border border-line bg-white pr-9 pl-4 text-sm font-medium text-ink transition-colors hover:border-ink focus:outline-none"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
      </span>
    </label>
  );
};

export default SortSelect;
