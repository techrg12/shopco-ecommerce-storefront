import { useMemo } from "react";
import { useProducts } from "../hooks/useProducts";
import { useRecentlyViewedStore } from "../stores/useRecentlyViewedStore";
import type { Product } from "../types/Products";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";

interface RecentlyViewedProps {
  excludeId?: number;
  className?: string;
}

const RecentlyViewed = ({ excludeId, className = "" }: RecentlyViewedProps) => {
  const { data = [] } = useProducts();
  const viewedIds = useRecentlyViewedStore((state) => state.ids);

  const products = useMemo(() => viewedIds
    .filter((id) => id !== excludeId)
    .map((id) => data.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product))
    .slice(0, 4), [viewedIds, data, excludeId]);

  if (products.length === 0) return null;

  return (
    <section className={className}>
      <SectionHeading eyebrow="Pick up where you left off" title="Recently viewed" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
        {products.map((product) => <ProductCard key={product.id} items={product} />)}
      </div>
    </section>
  );
};

export default RecentlyViewed;
