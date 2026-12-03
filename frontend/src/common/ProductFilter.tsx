import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Check, SlidersHorizontal, X } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useProductFilters } from '../hooks/useProductFilters';
import { getColorName } from '../utils/colors';
import { getPriceCeiling, toColorParam, toSlug } from '../utils/productFilters';

const SIZE_ORDER = ["Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large"];
const LIGHT_SWATCHES = ["F5F5F5", "F5DD06", "B9B4B4"];

interface ProductFilterProps {
  onClose?: () => void;
  resultCount?: number;
}

const FilterSection = ({ title, children }: { title: string, children: ReactNode }) => (
  <div className="border-t border-line py-6">
    <h3 className="mb-4 text-sm font-semibold text-ink">{title}</h3>
    {children}
  </div>
)

const OptionList = ({ options, selected, onSelect }: { options: { label: string, count: number }[], selected: string, onSelect: (slug: string) => void }) => (
  <ul className="flex flex-col gap-1">
    {options.map(({ label, count }) => {
      const slug = toSlug(label);
      const isActive = selected === slug;
      return (
        <li key={slug}>
          <button
            type="button"
            onClick={() => onSelect(isActive ? "" : slug)}
            aria-pressed={isActive}
            className={`-mx-2 flex w-[calc(100%+1rem)] items-center justify-between rounded-xl px-2 py-2 text-sm transition-colors ${isActive ? "bg-mist font-medium text-ink" : "text-muted hover:bg-mist hover:text-ink"}`}
          >
            <span className="flex items-center gap-2">
              {isActive && <Check className="size-4" />}
              {label}
            </span>
            <span className="text-xs tabular-nums">{count}</span>
          </button>
        </li>
      );
    })}
  </ul>
)

const countBy = (values: string[]) => {
  const counts = new Map<string, number>();
  values.forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));
  return [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => a.label.localeCompare(b.label));
}

const ProductFilter = ({ onClose, resultCount }: ProductFilterProps) => {
  const { data = [] } = useProducts();
  const { filters, setSingle, toggleListValue, setPriceRange, clearFilters, activeFilterCount } = useProductFilters();

  const priceCeiling = getPriceCeiling(data) || 500;
  const committedRange = useMemo(
    () => [filters.minPrice ?? 0, filters.maxPrice ?? priceCeiling],
    [filters.minPrice, filters.maxPrice, priceCeiling]
  );
  const [sliderValue, setSliderValue] = useState<number[]>(committedRange);

  useEffect(() => {
    setSliderValue(committedRange);
  }, [committedRange]);

  const categories = useMemo(() => countBy(data.map((product) => product.category ?? "").filter(Boolean)), [data]);
  const styles = useMemo(() => countBy(data.map((product) => product.dressStyle ?? "").filter(Boolean)), [data]);
  const colors = useMemo(() => [...new Set(data.flatMap((product) => product.colors ?? []))], [data]);
  const sizes = useMemo(() => {
    const available = new Set(data.flatMap((product) => product.sizes ?? []));
    return SIZE_ORDER.filter((size) => available.has(size));
  }, [data]);

  const commitPrice = (value: number | number[]) => {
    if (!Array.isArray(value)) return;
    const [min, max] = value;
    setPriceRange(min > 0 ? min : null, max < priceCeiling ? max : null);
  }

  const handleStyle = {
    backgroundColor: 'var(--color-white)',
    borderColor: 'var(--color-ink)',
    borderWidth: 2,
    opacity: 1,
    width: 22,
    height: 22,
    marginTop: -8,
    boxShadow: '0 2px 8px rgb(0 0 0 / 0.12)',
  }

  return (
    <div className="card h-fit p-6">
      <div className="flex items-center justify-between pb-6">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold">
          <SlidersHorizontal className="size-[18px]" />
          Filters
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-ink px-2 py-0.5 font-sans text-xs font-semibold text-white tabular-nums">{activeFilterCount}</span>
          )}
        </h2>
        <div className="flex items-center gap-1">
          {activeFilterCount > 0 && (
            <button type="button" onClick={clearFilters} className="rounded-full px-3 py-1.5 text-[13px] text-muted transition-colors hover:bg-mist hover:text-ink">
              Clear all
            </button>
          )}
          {onClose && (
            <button type="button" onClick={onClose} className="btn-icon -mr-2" aria-label="Close filters">
              <X className="size-5" />
            </button>
          )}
        </div>
      </div>

      <FilterSection title="Categories">
        <OptionList options={categories} selected={filters.category} onSelect={(slug) => setSingle("category", slug)} />
      </FilterSection>

      <FilterSection title="Price">
        <div className="px-2 pt-2">
          <Slider
            range
            min={0}
            max={priceCeiling}
            step={5}
            value={sliderValue}
            trackStyle={[{ backgroundColor: 'var(--color-ink)', height: 4 }]}
            handleStyle={[handleStyle, handleStyle]}
            railStyle={{ backgroundColor: 'var(--color-line)', height: 4 }}
            onChange={(value) => Array.isArray(value) && setSliderValue(value)}
            onChangeComplete={commitPrice}
            ariaLabelForHandle={["Minimum price", "Maximum price"]}
          />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm tabular-nums">
          <div className="rounded-xl bg-mist px-3 py-2">
            <span className="block text-[11px] text-muted">Min</span>
            <span className="font-semibold">${sliderValue[0]}</span>
          </div>
          <div className="rounded-xl bg-mist px-3 py-2">
            <span className="block text-[11px] text-muted">Max</span>
            <span className="font-semibold">${sliderValue[1]}</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Colors">
        <div className="flex flex-wrap gap-3">
          {colors.map((hex) => {
            const param = toColorParam(hex);
            const isActive = filters.colors.includes(param);
            return (
              <button
                key={hex}
                type="button"
                onClick={() => toggleListValue("colors", param)}
                aria-pressed={isActive}
                aria-label={getColorName(hex)}
                title={getColorName(hex)}
                className={`flex size-9 items-center justify-center rounded-full ring-1 ring-black/10 ring-inset transition-all duration-200 ${isActive ? "scale-105 shadow-[0_0_0_2px_var(--color-white),0_0_0_4px_var(--color-ink)]" : "hover:scale-105"}`}
                style={{ backgroundColor: hex }}
              >
                {isActive && <Check className={`size-4 ${LIGHT_SWATCHES.includes(param) ? "text-[#0b0b0c]" : "text-snow"}`} strokeWidth={3} />}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => {
            const slug = toSlug(size);
            const isActive = filters.sizes.includes(slug);
            return (
              <button
                key={slug}
                type="button"
                onClick={() => toggleListValue("sizes", slug)}
                aria-pressed={isActive}
                className={`h-10 rounded-full border px-4 text-[13px] font-medium whitespace-nowrap transition-all duration-200 ${isActive ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"}`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Dress Style">
        <OptionList options={styles} selected={filters.style} onSelect={(slug) => setSingle("style", slug)} />
      </FilterSection>

      {onClose && (
        <button type="button" onClick={onClose} className="btn btn-primary mt-2 w-full">
          Show {resultCount ?? ""} {resultCount === 1 ? "result" : "results"}
        </button>
      )}
    </div>
  )
}

export default ProductFilter
