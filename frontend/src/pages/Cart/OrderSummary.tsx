import type { ReactNode } from "react";

interface OrderSummaryProps {
  title: string;
  subTotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode?: string | null;
  children?: ReactNode;
  footer?: ReactNode;
}

const SummaryRow = ({ label, value, className = "" }: { label: string, value: string, className?: string }) => (
  <div className="flex items-center justify-between text-[15px]">
    <dt className="text-muted">{label}</dt>
    <dd className={`font-medium tabular-nums ${className}`}>{value}</dd>
  </div>
);

const OrderSummary = ({ title, subTotal, discount, deliveryFee, total, couponCode, children, footer }: OrderSummaryProps) => {
  return (
    <aside className="card h-fit p-6 lg:sticky lg:top-24 md:p-7">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      {children}
      <dl className="mt-6 space-y-4">
        <SummaryRow label="Subtotal" value={`$${subTotal.toFixed(2)}`} />
        {discount > 0 && (
          <SummaryRow label={couponCode ? `Discount (${couponCode})` : "Discount"} value={`-$${discount.toFixed(2)}`} className="text-success" />
        )}
        <SummaryRow label="Delivery Fee" value={deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`} />
      </dl>
      <div className="my-6 h-px bg-line" />
      <div className="flex items-center justify-between">
        <span className="font-medium">Total</span>
        <span className="font-display text-2xl font-bold tabular-nums">${total.toFixed(2)}</span>
      </div>
      {footer}
    </aside>
  );
};

export default OrderSummary;
