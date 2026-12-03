import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Lock, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import ControlledInput from "../../common/ControlledInput";
import EmptyState from "../../common/EmptyState";
import { checkoutSchema } from "../../schemas/CheckoutSchema";
import useCartStore from "../../stores/CartStore";
import { useAddressStore } from "../../stores/useAddressStore";
import { useAuthStore } from "../../stores/useAuthStore";
import { useOrderStore } from "../../stores/useOrderStore";
import type { CheckoutFormValues } from "../../types/Form";
import { getColorName } from "../../utils/colors";
import { getCartTotals } from "../../utils/pricing";
import OrderSummary from "../Cart/OrderSummary";

const steps = ["Cart", "Details", "Payment"];
const FORM_ID = "checkout-form";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItem, couponCode, clearCart } = useCartStore((state) => state);
  const placeOrder = useOrderStore((state) => state.placeOrder);
  const user = useAuthStore((state) => state.user);
  const defaultAddress = useAddressStore((state) => state.addresses.find((address) => address.id === state.defaultAddressId));

  const totals = getCartTotals(cartItem, couponCode);

  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<CheckoutFormValues>({
    mode: "onTouched",
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      firstName: user?.first_name ?? "",
      lastName: user?.last_name ?? "",
      email: user?.email ?? "",
      address: defaultAddress?.street ?? "",
      city: defaultAddress?.city ?? "",
      zipCode: defaultAddress?.zipCode ?? "",
    },
  });

  const onSubmit = (customer: CheckoutFormValues) => {
    const order = placeOrder({ items: cartItem, totals, couponCode, customer });
    clearCart();
    toast.success("Order placed", { description: `Order ${order.id} is on its way to processing.` });
    navigate(`/order/${order.id}`, { replace: true });
  };

  if (cartItem.length === 0) {
    return (
      <Container className="pt-8">
        <EmptyState
          icon={ShoppingBag}
          title="Nothing to check out"
          text="Your cart is empty. Add a few products and come back here to place your order."
          action={<button type="button" onClick={() => navigate("/shop")} className="btn btn-primary btn-lg">Start shopping <ArrowRight className="size-4" /></button>}
        />
      </Container>
    );
  }

  return (
    <Container className="pt-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />

      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h1 className="display-title text-4xl md:text-5xl">Checkout</h1>
        <ol className="flex items-center gap-2 text-sm">
          {steps.map((step, index) => {
            const isDone = index === 0;
            const isCurrent = index === 1;
            return (
              <li key={step} className="flex items-center gap-2">
                <span
                  className={`flex size-7 items-center justify-center rounded-full text-xs font-semibold ${isDone ? "bg-success text-snow" : isCurrent ? "bg-ink text-white" : "bg-mist text-muted"}`}
                >
                  {isDone ? <Check className="size-3.5" strokeWidth={3} /> : index + 1}
                </span>
                <span className={isCurrent ? "font-medium" : "text-muted"}>{step}</span>
                {index < steps.length - 1 && <span className="mx-1 h-px w-6 bg-line" />}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px] lg:gap-8">
        <form id={FORM_ID} className="card p-6 md:p-8" onSubmit={handleSubmit(onSubmit)} noValidate>
          <section>
            <h2 className="font-display text-xl font-bold">Contact</h2>
            <p className="mt-1 text-sm text-muted">We'll send your order confirmation here.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <ControlledInput name="firstName" control={control} errors={errors} label="First Name" placeholder="Enter your first name" type="text" />
              <ControlledInput name="lastName" control={control} errors={errors} label="Last Name" placeholder="Enter your last name" type="text" />
              <div className="sm:col-span-2">
                <ControlledInput name="email" control={control} errors={errors} label="Email Address" placeholder="Enter your email" type="email" />
              </div>
            </div>
          </section>

          <div className="my-8 h-px bg-line" />

          <section>
            <h2 className="font-display text-xl font-bold">Shipping address</h2>
            <p className="mt-1 text-sm text-muted">Where should we deliver your order?</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <ControlledInput name="address" control={control} errors={errors} label="Address" placeholder="House number and street" type="text" />
              </div>
              <ControlledInput name="city" control={control} errors={errors} label="City" placeholder="City" type="text" />
              <ControlledInput name="zipCode" control={control} errors={errors} label="Zip Code" placeholder="Zip Code" type="text" />
            </div>
          </section>

          <div className="my-8 h-px bg-line" />

          <section>
            <h2 className="font-display text-xl font-bold">Payment</h2>
            <p className="mt-1 text-sm text-muted">Pay with cash or card when your order is delivered. Online payment is coming soon.</p>
          </section>
        </form>

        <OrderSummary
          title="Your Order"
          {...totals}
          couponCode={couponCode}
          footer={
            <>
              <button type="submit" form={FORM_ID} disabled={isSubmitting} className="btn btn-primary btn-lg mt-6 w-full">
                <Lock className="size-4" /> Place Order
              </button>
              <p className="mt-4 text-center text-xs text-muted">
                By placing your order you agree to our terms and privacy policy.
              </p>
            </>
          }
        >
          <ul className="mt-6 max-h-[300px] space-y-4 overflow-y-auto pt-1.5 pr-1">
            {cartItem.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <div className="relative">
                  <img src={item.image} alt={item.title} className="size-14 rounded-xl bg-mist object-cover" />
                  <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-white tabular-nums">
                    {item.count}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted">{item.size} · {getColorName(item.color)}</p>
                </div>
                <span className="text-sm font-medium tabular-nums">${(item.price * item.count).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </OrderSummary>
      </div>
    </Container>
  );
};

export default CheckoutPage;
