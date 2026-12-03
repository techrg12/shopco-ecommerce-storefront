import { useMemo } from "react";
import Breadcrumbs from "../../common/Breadcrumbs";
import CommonPagination from "../../common/CommonPagination";
import Container from "../../common/Container";
import ProductCard from "../../common/ProductCard";
import ProductCardSkeleton from "../../common/ProductCardSkeleton";
import SortSelect from "../../common/SortSelect";
import { useProductFilters } from "../../hooks/useProductFilters";
import { useProducts } from "../../hooks/useProducts";
import { paginate, sortProducts } from "../../utils/productFilters";
import type { SortOption } from "../../types/Products";

const PAGE_SIZE = 12;

const NewArrivals = () => {
  const { data: products = [], isLoading } = useProducts();
  const { filters, setSingle, setPage } = useProductFilters("newest");

  const sortedProducts = useMemo(() => sortProducts(products, filters.sort), [products, filters.sort]);
  const { pageItems, totalPages, currentPage } = paginate(sortedProducts, filters.page, PAGE_SIZE);

  const handlePageChange = (page: number) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Container className="pt-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "New Arrivals" }]} />

      <div className="mb-10 flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow mb-3">Just dropped</p>
          <h1 className="display-title text-4xl md:text-6xl">New Arrivals</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Discover the latest trends in streetwear, casual tees, and premium styling curated just for you.
          </p>
        </div>
        <SortSelect value={filters.sort} onChange={(value) => setSingle("sort", value === "newest" ? "" : value as SortOption)} />
      </div>

      {!isLoading && sortedProducts.length === 0 ? (
        <div className="rounded-4xl bg-mist py-24 text-center">
          <p className="font-medium text-muted">No new arrivals found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => <ProductCardSkeleton key={index} />)
            : pageItems.map((product) => <ProductCard key={product.id} items={product} />)}
        </div>
      )}

      <CommonPagination page={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
    </Container>
  );
};

export default NewArrivals;
