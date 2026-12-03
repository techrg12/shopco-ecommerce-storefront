import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartState, CartProduct } from "../types/Products"

const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            cart: 0,
            cartItem: [],
            couponCode: null,
            addToCart: (count = 1) =>
                set((state) => ({
                    cart: state.cart + count
                })),
            cartProduct: (data: CartProduct) => {
                set((state) => ({
                    cartItem: [...state.cartItem, data]
                }))
            },
            removeCartProduct: (id: number) => {
                set((state) => ({
                    cartItem: state.cartItem.filter((items) => items.id !== id)
                }))
            },
            updateCartProductCount: (id: number, count: number) => {
                set((state) => ({
                    cartItem: state.cartItem.map((item) => item.id === id ? { ...item, count } : item)
                }))
            },
            clearCart: () => set({ cart: 0, cartItem: [], couponCode: null }),
            applyCoupon: (code: string) => set({ couponCode: code }),
            removeCoupon: () => set({ couponCode: null }),
        }),
        { name: "cart_storage" }
    )
)

export default useCartStore;
