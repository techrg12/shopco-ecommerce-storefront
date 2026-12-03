export interface Product {
  id: number;
  image: string;
  title: string;
  rating: number;
  price: number;
  category?: string;
  description?: string;
  short_description?: string;
  colors?: string[];
  sizes?: string[];
  dressStyle?: string;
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
    clearCart: () => void;
    couponCode: string | null;
    applyCoupon: (code: string) => void;
    removeCoupon: () => void;
}

export interface CartTotals {
  subTotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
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
export type SortOption = "popular" | "newest" | "price-low" | "price-high" | "rating";

export interface ProductFilters {
  query: string;
  category: string;
  style: string;
  colors: string[];
  sizes: string[];
  minPrice: number | null;
  maxPrice: number | null;
  sort: SortOption;
  page: number;
}

export interface OrderCustomer {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartProduct[];
  totals: CartTotals;
  couponCode: string | null;
  customer: OrderCustomer;
  status: "Processing" | "Shipped" | "Delivered";
}

export interface OrderState {
  orders: Order[];
  placeOrder: (order: Omit<Order, "id" | "createdAt" | "status">) => Order;
}

export interface WishlistState {
  ids: number[];
  toggleWishlist: (id: number) => boolean;
}

export interface RecentlyViewedState {
  ids: number[];
  addRecentlyViewed: (id: number) => void;
}
