import { create } from "zustand"

interface CartProduct {
    id: number,
    title: string,
    price: number,
    image: string,
    count: number,
    color: string,
    size: string,
}

interface CartState {
    cart: number,
    addToCart: (count?:number) => void;
    incrementCart: () => void;
    descrementCart:() => void;
    cartProduct: (data: CartProduct) => void;
    cartItem: CartProduct[];
    removeCartProduct:(id: number) => void;

}

const useCartStore = create<CartState>((set) => ({
    cart:0,
    cartItem:[],
    addToCart: (count = 1) => 
        set((state) => ({
            cart: state.cart + count
        })),
    incrementCart: () => {
        set((state) => ({
            cart: state.cart + 1
        }))
    },
    descrementCart: () => {
        set((state) => ({
            cart: state.cart - 1
        }))
    },
    cartProduct: (data: CartProduct) => {
        set((state) => ({
          cartItem: [...state.cartItem, data]
        }))
    },
    removeCartProduct: (id: number) => {
        set((state) => ({
            cartItem: state.cartItem.filter((items) => items.id !== id)
        }))
    }

}))

export default useCartStore;