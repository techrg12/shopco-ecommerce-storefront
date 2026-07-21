import {lazy} from "react";

export const Home = lazy(() => import("../pages/Home/Index"));
export const SingleProduct = lazy(() => import("../pages/Product/Index"));
export const Shop = lazy(() => import("../pages/Shop/Index"));
export const PageNotFound  = lazy(() => import("../pages/NotFound/Index"));
export const Cart = lazy(() => import("../pages/Cart/Index"))