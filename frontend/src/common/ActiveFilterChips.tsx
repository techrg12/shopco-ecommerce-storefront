import { X } from "lucide-react";
import { useProductFilters } from "../hooks/useProductFilters";
import { getColorName } from "../utils/colors";

const Chip = ({ label, onRemove }: { label: string, onRemove: () => void }) => (
  <button
    type="button"
    onClick={onRemove}
    className="chip gap-1 py-1.5 pr-2 transition-colors hover:border-ink"
    aria-label={`Remove filter ${label}`}
  >
    {label}
    <X className="size-3.5 text-muted" />
  </button>
);

const titleCase = (slug: string) => slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join("-");

const ActiveFilterChips = () => {
  const { filters, setSingle, toggleListValue, setPriceRange, clearFilters, activeFilterCount } = useProductFilters();
  if (activeFilterCount === 0) return null;

  const { query, category, style, colors, sizes, minPrice, maxPrice } = filters;
  const priceLabel = `$${minPrice ?? 0} – ${maxPrice !== null ? `$${maxPrice}` : "any"}`;

  return (
    <div className="mb-8 flex flex-wrap items-center gap-2">
      {query && <Chip label={`“${query}”`} onRemove={() => setSingle("q", "")} />}
      {category && <Chip label={titleCase(category)} onRemove={() => setSingle("category", "")} />}
      {style && <Chip label={titleCase(style)} onRemove={() => setSingle("style", "")} />}
      {colors.map((color) => (
        <Chip key={color} label={getColorName(`#${color}`)} onRemove={() => toggleListValue("colors", color)} />
      ))}
      {sizes.map((size) => (
        <Chip key={size} label={titleCase(size)} onRemove={() => toggleListValue("sizes", size)} />
      ))}
      {(minPrice !== null || maxPrice !== null) && <Chip label={priceLabel} onRemove={() => setPriceRange(null, null)} />}
      <button type="button" onClick={clearFilters} className="px-2 text-[13px] font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
        Clear all
      </button>
    </div>
  );
};

export default ActiveFilterChips;
