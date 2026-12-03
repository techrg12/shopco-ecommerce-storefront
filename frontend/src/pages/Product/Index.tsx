import produc1 from "../../assets/images/product1.png";
import produc2 from "../../assets/images/product2.png";
import produc3 from "../../assets/images/product3.png";
import Container from "../../common/Container";
import StarRating from "../../common/StarRatings";
import { useEffect, useMemo, useState } from "react";
import CustomButton from "../../common/CustomButton";
import Breadcrumbs from "../../common/Breadcrumbs";
import QuantityStepper from "../../common/QuantityStepper";
import SectionHeading from "../../common/SectionHeading";
import ProductCardSkeleton from "../../common/ProductCardSkeleton";
import { ArrowRight, Check, RotateCcw, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import SingleProdTab from "./SingleProdTab";
import ColorList from "../../common/ColorList";
import SizeList from "../../common/SizeList";
import { useProducts } from "../../hooks/useProducts";
import ProductCard from "../../common/ProductCard";
import useCartStore from "../../stores/CartStore";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import WishlistButton from "../../common/WishlistButton";
import RecentlyViewed from "../../common/RecentlyViewed";
import { useRecentlyViewedStore } from "../../stores/useRecentlyViewedStore";
import { getColorName } from "../../utils/colors";
import { toSlug } from "../../utils/productFilters";

const DEFAULT_COLORS = ["#000000"];
const DEFAULT_SIZES = ["Small", "Medium", "Large", "X-Large"];

import type { Product } from "../../types/Products";

const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartProduct, cartItem } = useCartStore(
    (state) => state,
  );

  const { data, isLoading } = useProducts();
  const addRecentlyViewed = useRecentlyViewedStore((state) => state.addRecentlyViewed);
  const [selectColor, setSelectColor] = useState<string>("");
  const [selectSize, setSelectSize] = useState<string>("");
  const [selectedLimit, setSelectedLimit] = useState<number>(1);
  const [productImage, setProductImage] = useState<string>("");
  const [singleProduct, setSingleProduct] = useState<Product>();

  const { title, image, price, rating, short_description, category } = singleProduct || {};
  const colorsList = (singleProduct?.colors?.length ? singleProduct.colors : DEFAULT_COLORS).map((hex) => ({ value: hex, name: "color" }));
  const sizeList = (singleProduct?.sizes?.length ? singleProduct.sizes : DEFAULT_SIZES).map((size) => ({ title: size, value: size }));
  const activeImage = productImage || image;
  const originalPrice = price ? Math.round(price / 0.6) : 0;
  const galleryImages = [image, produc1, produc2, produc3].filter(Boolean) as string[];

  useEffect(() => {
    const findProduct = data?.find((items) => Number(items.id) === Number(id));
    setSingleProduct(findProduct);
    setProductImage("");
    setSelectedLimit(1);
    setSelectColor(findProduct?.colors?.[0] ?? DEFAULT_COLORS[0]);
    setSelectSize(findProduct?.sizes?.[0] ?? DEFAULT_SIZES[0]);
    if (findProduct) addRecentlyViewed(findProduct.id);
  }, [id, data, addRecentlyViewed])

  const handleColorCHange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectColor(e.target.value);
  };

  const handleSizeChange = (size: string) => {
    setSelectSize(size);
  };

  const handleImageChange = (imageSrc: string) => {
    setProductImage(imageSrc);
  };

  const handleLimitChange = (type: string) => {
    switch (type) {
      case "increment":
        setSelectedLimit((prev) => prev + 1);
        break;
      case "decrement":
        setSelectedLimit((prev) => prev - 1);
        break;
      default:
        break;
    }
  };

  const addToCartProducts = () => {
    cartProduct({
      id: Number(id),
      title: title || "",
      price: price || 0,
      image: activeImage || "",
      count: selectedLimit,
      color: selectColor,
      size: selectSize,
    })
    addToCart(selectedLimit);
    toast.success("Added to cart", {
      description: `${title} · ${selectSize} · ${getColorName(selectColor)}`,
      action: { label: "View cart", onClick: () => navigate("/cart") },
    });
  }

  const randomProducts = useMemo(() => {
    if (!data) return [];
    return data.filter((product) => product.id !== Number(id)).sort(() => Math.random() - 0.5).slice(0, 4);
  }, [data, id]);

  const redirectToCart = () => {
    navigate("/cart");
  }

  const checkProductInCart = () => {
    return cartItem.some((items) => items.id === Number(id))
  }

  return (
    <Container className="pt-8">
      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: "Shop", to: "/shop" },
          ...(category ? [{ label: category, to: `/shop?category=${toSlug(category)}` }] : []),
          { label: title || "Product" },
        ]}
      />

      {/* Top section start */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-3 md:flex-row md:gap-4">
          <div className="no-scrollbar -m-1 flex gap-3 overflow-x-auto p-1 md:w-[128px] md:shrink-0 md:flex-col md:overflow-visible">
            {galleryImages.map((src, index) => {
              const isActive = activeImage === src;
              return (
                <button
                  key={`${src}-${index}`}
                  type="button"
                  onClick={() => handleImageChange(src)}
                  className={`aspect-square w-20 shrink-0 overflow-hidden rounded-2xl bg-mist transition-all md:w-full ${isActive ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : "opacity-70 hover:opacity-100"}`}
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={isActive}
                >
                  <img src={src} alt="" className="size-full object-cover" />
                </button>
              );
            })}
          </div>
          <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-4xl bg-mist">
            {activeImage ? (
              <img key={activeImage} src={activeImage} alt={title} className="size-full object-cover" />
            ) : (
              <div className="skeleton size-full rounded-4xl" />
            )}
            <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-snow">
              -40%
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          {category && <p className="eyebrow mb-3">{category}</p>}
          <h1 className="display-title text-4xl leading-[1.02] md:text-5xl">
            {title}
          </h1>
          <div className="mt-4">
            <StarRating rating={rating || 0} maxstars={5} showRating />
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-display text-4xl font-bold tabular-nums">${price}</span>
            {originalPrice > 0 && (
              <span className="font-display text-2xl font-bold text-ink/30 tabular-nums line-through">
                ${originalPrice}
              </span>
            )}
            <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">
              Save 40%
            </span>
          </p>
          <p className="mt-6 text-[15px] leading-relaxed text-muted">
            {short_description}
          </p>

          {/* choose color section */}
          <div className="mt-8 border-t border-line pt-6">
            <p className="mb-4 text-sm">
              <span className="text-muted">Color:</span>{" "}
              <span className="font-medium">{getColorName(selectColor)}</span>
            </p>
            <div className="flex flex-wrap gap-3">
              {colorsList.map((items) => {
                return (
                  <ColorList
                    key={items.value}
                    items={items}
                    selectColor={selectColor}
                    handleColorChange={handleColorCHange}
                  />
                );
              })}
            </div>
          </div>

          {/* choose size section */}
          <div className="mt-6 border-t border-line pt-6">
            <div className="mb-4 flex items-center justify-between text-sm">
              <p>
                <span className="text-muted">Size:</span>{" "}
                <span className="font-medium">{selectSize}</span>
              </p>
              <Link to="/coming-soon" className="text-muted underline underline-offset-4 hover:text-ink">Size guide</Link>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {sizeList.map((items) => {
                return (
                  <SizeList
                    key={items.value}
                    items={items}
                    selectSize={selectSize}
                    handleSizeChange={handleSizeChange}
                  />
                );
              })}
            </div>
          </div>

          {/* Add to cart button section */}
          <div className="mt-8 flex gap-3 border-t border-line pt-6">
            <QuantityStepper
              value={selectedLimit}
              onDecrement={() => selectedLimit > 1 && handleLimitChange("decrement")}
              onIncrement={() => handleLimitChange("increment")}
            />
            {
              !checkProductInCart() ?
                <CustomButton
                  className="btn btn-primary flex-1"
                  type="button"
                  title={<><ShoppingBag className="size-[18px]" /> Add to Cart</>}
                  onClick={() => addToCartProducts()}
                />
                :
                <CustomButton
                  className="btn flex-1 bg-success text-snow hover:bg-success/90"
                  type="button"
                  title={<><Check className="size-[18px]" /> In cart, go to cart <ArrowRight className="size-4" /></>}
                  onClick={() => redirectToCart()}
                />
            }
            {singleProduct && (
              <WishlistButton
                productId={singleProduct.id}
                productTitle={singleProduct.title}
                className="btn btn-outline size-12 shrink-0 px-0"
              />
            )}
          </div>

          <ul className="mt-6 grid gap-3 rounded-3xl bg-mist p-5 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2.5"><Truck className="size-[18px] shrink-0" /> Free delivery over $100</li>
            <li className="flex items-center gap-2.5"><RotateCcw className="size-[18px] shrink-0" /> 30-day returns</li>
            <li className="flex items-center gap-2.5"><ShieldCheck className="size-[18px] shrink-0" /> Secure checkout</li>
          </ul>
        </div>
      </div>
      {/* Top section end */}

      {/* bottom tabs section */}
      <div className="mt-20">
        <SingleProdTab />
      </div>

      {/* Related Products section */}
      <section className="mt-20">
        <SectionHeading eyebrow="Recommended" title="You might also like" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => <ProductCardSkeleton key={index} />)
            : randomProducts?.map((item) => (
              <ProductCard items={item} key={item.id} />
            ))}
        </div>
      </section>

      <RecentlyViewed excludeId={singleProduct?.id} className="mt-20" />
    </Container>
  );
};

export default SingleProduct;
