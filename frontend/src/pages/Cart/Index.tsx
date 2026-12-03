import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lock, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import CustomButton from "../../common/CustomButton";
import CustomInput from "../../common/CustomInput";
import QuantityStepper from "../../common/QuantityStepper";
import useCartStore from "../../stores/CartStore";
import { Link, useNavigate } from "react-router-dom";
import type { CartDataItems } from "../../types/Products";
import OrderSummary from "./OrderSummary";
import { findCoupon, FREE_DELIVERY_THRESHOLD, getCartTotals } from "../../utils/pricing";
import { getColorName } from "../../utils/colors";
import RecentlyViewed from "../../common/RecentlyViewed";

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItem, removeCartProduct, updateCartProductCount, couponCode, applyCoupon, removeCoupon } = useCartStore((state) => state);
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const handleLimitChange = (type: string, item: CartDataItems) => {
    const { id, count } = item
    switch (type) {
      case "increment":
        updateCartProductCount(Number(id), count + 1)
        break;
      case "decrement":
        updateCartProductCount(Number(id), count - 1)
        break;
      default:
        break;
    }
  };

  const { subTotal, discount, deliveryFee, total } = getCartTotals(cartItem, couponCode);
  const amountToFreeDelivery = FREE_DELIVERY_THRESHOLD - subTotal;

  const handleApplyCoupon = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError("Enter a promo code");
      return;
    }
    const coupon = findCoupon(code);
    if (!coupon) {
      setCouponError("This code isn't valid");
      return;
    }
    applyCoupon(code);
    setCouponInput("");
    setCouponError("");
    toast.success(`${code} applied`, { description: coupon.description });
  };

  const handleRemoveItem = (item: CartDataItems) => {
    removeCartProduct(Number(item.id));
    toast(`Removed ${item.title}`);
  };

  if (cartItem.length === 0) {
    return (
      <Container className="pt-8">
        <div className="flex flex-col items-center justify-center rounded-5xl bg-mist px-6 py-24 text-center">
          <span className="mb-6 flex size-20 items-center justify-center rounded-3xl bg-white shadow-soft">
            <ShoppingBag className="size-8" strokeWidth={1.5} />
          </span>
          <h1 className="display-title text-3xl md:text-4xl">Your cart is empty</h1>
          <p className="mt-3 mb-8 max-w-sm text-[15px] leading-relaxed text-muted">
            Looks like you haven't added any products to your cart yet. Discover our latest collections now.
          </p>
          <CustomButton
            type="button"
            title={<>Start shopping <ArrowRight className="size-4" /></>}
            className="btn btn-primary btn-lg"
            onClick={() => { navigate("/shop"); }}
          />
        </div>
        <RecentlyViewed className="mt-20" />
      </Container>
    );
  }

  return (
    <Container className="pt-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
      <div className="mb-8 flex items-end justify-between gap-4">
        <h1 className="display-title text-4xl md:text-5xl">Your Cart</h1>
        <span className="text-sm text-muted">{cartItem.length} {cartItem.length === 1 ? "item" : "items"}</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px] lg:gap-8">
        {/* Cart items */}
        <ul className="card divide-y divide-line px-4 md:px-6">
          <AnimatePresence initial={false}>
            {cartItem.map((item: CartDataItems) => {
              const { id, title, price, image, count, color, size } = item || {}
              return (
                <motion.li
                  key={id}
                  layout
                  exit={{ opacity: 0, height: 0 }}
                  className="flex gap-4 py-5 md:gap-5 md:py-6"
                >
                  <Link to={`/product/${id}`} className="size-24 shrink-0 overflow-hidden rounded-2xl bg-mist md:size-32">
                    <img src={image} alt={title} className="size-full object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold md:text-lg">{title}</h3>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <span className="chip bg-mist border-transparent">Size: {size}</span>
                          <span className="chip bg-mist border-transparent">
                            <span className="size-2.5 rounded-full ring-1 ring-black/10" style={{ backgroundColor: color }} />
                            {getColorName(color)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item)}
                        className="btn-icon -mt-1 -mr-2 text-muted hover:bg-accent-soft hover:text-accent"
                        aria-label={`Remove ${title} from cart`}
                      >
                        <Trash2 className="size-[18px]" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                      <p className="font-display text-xl font-bold tabular-nums">${price}</p>
                      <QuantityStepper
                        size="sm"
                        value={count}
                        onDecrement={() => count > 1 && handleLimitChange("decrement", item)}
                        onIncrement={() => handleLimitChange("increment", item)}
                      />
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>

        {/* Order summary */}
        <OrderSummary
          title="Order Summary"
          subTotal={subTotal}
          discount={discount}
          deliveryFee={deliveryFee}
          total={total}
          couponCode={couponCode}
          footer={
            <>
              {amountToFreeDelivery > 0 && (
                <div className="mt-6 rounded-2xl bg-mist p-4 text-[13px]">
                  <p>Add <span className="font-semibold tabular-nums">${amountToFreeDelivery.toFixed(2)}</span> more for free delivery.</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                    <div className="h-full rounded-full bg-ink transition-all duration-500" style={{ width: `${Math.min(100, (subTotal / FREE_DELIVERY_THRESHOLD) * 100)}%` }} />
                  </div>
                </div>
              )}
              {couponCode ? (
                <div className="mt-6 flex items-center justify-between rounded-2xl border border-dashed border-success/50 bg-success/5 px-4 py-3 text-sm">
                  <span className="flex items-center gap-2">
                    <Tag className="size-4 text-success" />
                    <span className="font-semibold">{couponCode}</span>
                    <span className="text-muted">applied</span>
                  </span>
                  <button type="button" onClick={removeCoupon} className="btn-icon size-8" aria-label="Remove promo code">
                    <X className="size-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="mt-6" noValidate>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 z-10 size-4 -translate-y-1/2 text-muted" />
                      <CustomInput
                        placeholder="Add promo code"
                        name="coupon_code"
                        type="text"
                        value={couponInput}
                        onChange={(e) => { setCouponInput(e.target.value); setCouponError(""); }}
                        className={`field rounded-full pl-10 uppercase placeholder:normal-case ${couponError ? "field-error" : ""}`}
                      />
                    </div>
                    <CustomButton type="submit" title="Apply" className="btn btn-outline" />
                  </div>
                  {couponError && <p className="mt-2 px-1 text-[13px] text-accent" role="alert">{couponError}</p>}
                </form>
              )}
              <CustomButton
                type="button"
                title={<>Go to Checkout <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></>}
                className="btn btn-primary btn-lg group mt-4 w-full"
                onClick={() => { navigate("/checkout") }}
              />
              <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
                <Lock className="size-3.5" /> Secure, encrypted checkout
              </p>
            </>
          }
        />
      </div>
    </Container>
  );
};

export default CartPage;
