import { useMemo } from "react";
import { ArrowRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import EmptyState from "../../common/EmptyState";
import ProductCard from "../../common/ProductCard";
import ProductCardSkeleton from "../../common/ProductCardSkeleton";
import RecentlyViewed from "../../common/RecentlyViewed";
import { useProducts } from "../../hooks/useProducts";
import { useWishlistStore } from "../../stores/useWishlistStore";
import type { Product } from "../../types/Products";

const Wishlist = () => {
  const { data = [], isLoading } = useProducts();
  const savedIds = useWishlistStore((state) => state.ids);

  const savedProducts = useMemo(() => savedIds
    .map((id) => data.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product)), [savedIds, data]);

  return (
    <Container className="pt-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />
      <div className="mb-8 flex items-end justify-between gap-4">
        <h1 className="display-title text-4xl md:text-5xl">Wishlist</h1>
        {savedIds.length > 0 && <span className="text-sm text-muted">{savedIds.length} saved</span>}
      </div>

      {savedIds.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Nothing saved yet"
          text="Tap the heart on any product to keep it here for later."
          action={<Link to="/shop" className="btn btn-primary btn-lg">Explore the shop <ArrowRight className="size-4" /></Link>}
        />
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {isLoading
            ? savedIds.map((id) => <ProductCardSkeleton key={id} />)
            : savedProducts.map((product) => <ProductCard key={product.id} items={product} />)}
        </div>
      )}

      <RecentlyViewed className="mt-20" />
    </Container>
  );
};

export default Wishlist;
