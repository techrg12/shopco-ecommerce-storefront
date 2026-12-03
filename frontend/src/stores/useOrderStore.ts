import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order, OrderState } from "../types/Products";

const createOrderId = () => `SC-${Date.now().toString(36).toUpperCase()}`;

export const useOrderStore = create<OrderState>()(
    persist(
        (set) => ({
            orders: [],
            placeOrder: (orderData) => {
                const order: Order = {
                    ...orderData,
                    id: createOrderId(),
                    createdAt: new Date().toISOString(),
                    status: "Processing",
                };
                set((state) => ({ orders: [order, ...state.orders] }));
                return order;
            }
        }),
        { name: "order_storage" }
    )
)
