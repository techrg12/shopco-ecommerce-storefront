import { create } from "zustand"

interface CartPropduct {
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
    addToCart: () => void;
    incrementCart: () => void;
    descrementCart:() => void;
    cartProduct: (data: CartPropduct) => void;
}

const useCartStore = create<CartState>((set) => ({
    cart:0,
    addToCart: () => 
        set((state) => ({
            cart: state.cart + 1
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
    cartProduct: (data: CartPropduct) => {
        console.log(data, "dataxxxxxx")
        set(() => ({

        }))
    }

}))

export default useCartStore;