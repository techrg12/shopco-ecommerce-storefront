export interface Product {
  id: number;
  image: string;
  title: string;
  rating: number;
  price: number;
  category?: string;
  description?: string;
  short_description?: string;
}

export interface ProductCardProps {
  items: Product
}

export interface ProductSearch {
  title: string,
  id: number
}

export interface CartProduct {
    id: number,
    title: string,
    price: number,
    image: string,
    count: number,
    color: string,
    size: string,
}

export interface CartState {
    cart: number,
    addToCart: (count?: number) => void;
    cartProduct: (data: CartProduct) => void;
    cartItem: CartProduct[];
    removeCartProduct: (id: number) => void;
    updateCartProductCount: (id: number, count: number) => void;
}

export interface CartDataItems {
  id: number,
  title: string,
  price: number,
  image: string,
  count: number,
  color: string,
  size: string
}

export interface BrandInfo {
  name: string;
  tagline: string;
  image: string;
  description: string;
}