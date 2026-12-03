import type { CartProduct, CartTotals } from "../types/Products";

export const FREE_DELIVERY_THRESHOLD = 100;
export const DELIVERY_FEE = 15;

export const COUPONS: Record<string, { percentOff: number, description: string }> = {
    WELCOME20: { percentOff: 20, description: "20% off your first order" },
    SHOPCO10: { percentOff: 10, description: "10% off everything" },
};

export const findCoupon = (code: string) => COUPONS[code.trim().toUpperCase()];

export const getCartTotals = (items: CartProduct[], couponCode: string | null): CartTotals => {
    const subTotal = items.reduce((total, item) => total + item.price * item.count, 0);
    const percentOff = couponCode ? findCoupon(couponCode)?.percentOff ?? 0 : 0;
    const discount = Math.round(subTotal * percentOff) / 100;
    const deliveryFee = subTotal === 0 || subTotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

    return { subTotal, discount, deliveryFee, total: subTotal - discount + deliveryFee };
};

export const formatPrice = (value: number) => `$${value.toFixed(2)}`;
