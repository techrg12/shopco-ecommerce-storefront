import { ArrowRight, CircleCheck, PackageSearch } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Container from "../../common/Container";
import EmptyState from "../../common/EmptyState";
import { useOrderStore } from "../../stores/useOrderStore";
import { getColorName } from "../../utils/colors";
import { formatPrice } from "../../utils/pricing";
import OrderSummary from "../Cart/OrderSummary";

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const order = useOrderStore((state) => state.orders.find((item) => item.id === orderId));

  if (!order) {
    return (
      <Container className="pt-8">
        <EmptyState
          icon={PackageSearch}
          title="Order not found"
          text="We couldn't find this order. It may have been placed on another device."
          action={<Link to="/account?tab=orders" className="btn btn-primary">View my orders</Link>}
        />
      </Container>
    );
  }

  const { customer, items, totals, couponCode, createdAt } = order;
  const placedOn = new Date(createdAt).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });

  return (
    <Container className="pt-10">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-success/10">
          <CircleCheck className="size-10 text-success" strokeWidth={1.75} />
        </span>
        <p className="eyebrow mb-3">Order {order.id}</p>
        <h1 className="display-title text-4xl md:text-5xl">Thank you, {customer.firstName}!</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          Your order was placed on {placedOn}. We'll email updates to <span className="font-medium text-ink">{customer.email}</span>.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px] lg:gap-8">
        <div className="card p-6 md:p-8">
          <h2 className="font-display text-xl font-bold">Items</h2>
          <ul className="mt-6 divide-y divide-line">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <img src={item.image} alt={item.title} className="size-16 rounded-xl bg-mist object-cover" />
                <div className="min-w-0 flex-1">
                  <Link to={`/product/${item.id}`} className="block truncate font-medium hover:underline">{item.title}</Link>
                  <p className="text-sm text-muted">{item.size} · {getColorName(item.color)} · Qty {item.count}</p>
                </div>
                <span className="font-medium tabular-nums">{formatPrice(item.price * item.count)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <h3 className="eyebrow mb-3">Shipping to</h3>
              <p className="text-sm leading-relaxed">
                {customer.firstName} {customer.lastName}<br />
                {customer.address}<br />
                {customer.city} {customer.zipCode}
              </p>
            </div>
            <div>
              <h3 className="eyebrow mb-3">Status</h3>
              <span className="chip border-transparent bg-mist">
                <span className="size-2 rounded-full bg-amber-500" />
                {order.status}
              </span>
            </div>
          </div>
        </div>

        <OrderSummary
          title="Summary"
          {...totals}
          couponCode={couponCode}
          footer={
            <div className="mt-6 grid gap-2">
              <Link to="/shop" className="btn btn-primary w-full">Continue shopping <ArrowRight className="size-4" /></Link>
              <Link to="/account?tab=orders" className="btn btn-outline w-full">View all orders</Link>
            </div>
          }
        />
      </div>
    </Container>
  );
};

export default OrderConfirmation;
