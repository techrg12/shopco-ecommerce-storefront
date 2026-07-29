import { create } from "zustand"
import type { CartState, CartProduct } from "../types/Products"

const useCartStore = create<CartState>((set) => ({
    cart: 0,
    cartItem: [],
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
        set((state) => {
            return {
                cartItem: state.cartItem.map((item) => {
                    return item.id === id ? { ...item, count: count } : item
                })

            }
        })
    }

}))

export default useCartStore;