import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SearchX, SlidersHorizontal } from "lucide-react";
import ActiveFilterChips from "../../common/ActiveFilterChips";
import Breadcrumbs from "../../common/Breadcrumbs";
import CommonPagination from "../../common/CommonPagination";
import Container from "../../common/Container";
import EmptyState from "../../common/EmptyState";
import ProductCard from "../../common/ProductCard";
import ProductCardSkeleton from "../../common/ProductCardSkeleton";
import ProductFilter from "../../common/ProductFilter";
import SortSelect from "../../common/SortSelect";
import { useProductFilters } from "../../hooks/useProductFilters";
import { useProducts } from "../../hooks/useProducts";
import { filterProducts, paginate, sortProducts } from "../../utils/productFilters";
import type { SortOption } from "../../types/Products";

const PAGE_SIZE = 9;

const Index = () => {
  const { data = [], isLoading } = useProducts();
  const { filters, setSingle, setPage, clearFilters, activeFilterCount } = useProductFilters();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const results = useMemo(() => sortProducts(filterProducts(data, filters), filters.sort), [data, filters]);
  const { pageItems, totalPages, currentPage } = paginate(results, filters.page, PAGE_SIZE);

  useEffect(() => {
    document.body.style.overflow = isFilterOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFilterOpen]);

  const handlePageChange = (page: number) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const title = filters.query ? `Results for “${filters.query}”` : "Shop";
  const firstShown = results.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const lastShown = Math.min(currentPage * PAGE_SIZE, results.length);

  return (
    <Container className="pt-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: filters.query ? "Search" : "Shop" }]} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr]">
        {/* Filter section (desktop) */}
        <aside className="hidden lg:block">
          <div className="no-scrollbar sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-3xl">
            <ProductFilter />
          </div>
        </aside>

        {/* Product list section */}
        <section>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <h1 className="display-title truncate text-4xl md:text-5xl">{title}</h1>
              <p className="mt-2 text-sm text-muted tabular-nums">
                {isLoading
                  ? "Loading products…"
                  : results.length
                    ? `Showing ${firstShown}–${lastShown} of ${results.length} products`
                    : "No products found"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsFilterOpen(true)}
                className="btn btn-outline btn-sm lg:hidden"
              >
                <SlidersHorizontal className="size-4" />
                Filters
                {activeFilterCount > 0 && <span className="rounded-full bg-ink px-1.5 text-[11px] text-white tabular-nums">{activeFilterCount}</span>}
              </button>
              <SortSelect value={filters.sort} onChange={(value) => setSingle("sort", value === "popular" ? "" : value as SortOption)} />
            </div>
          </div>

          <ActiveFilterChips />

          {!isLoading && results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No matching products"
              text="Try removing a filter or searching for something else."
              action={<button type="button" onClick={clearFilters} className="btn btn-primary">Clear all filters</button>}
            />
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 xl:grid-cols-3">
              {isLoading
                ? Array.from({ length: 6 }).map((_, index) => <ProductCardSkeleton key={index} />)
                : pageItems.map((item) => <ProductCard items={item} key={item.id} />)}
            </div>
          )}

          <CommonPagination page={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </section>
      </div>

      {/* Filter drawer (mobile) */}
      <AnimatePresence>
        {isFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-4xl bg-paper p-3"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
            >
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-line" />
              <ProductFilter onClose={() => setIsFilterOpen(false)} resultCount={results.length} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Container>
  )
}

export default Index
