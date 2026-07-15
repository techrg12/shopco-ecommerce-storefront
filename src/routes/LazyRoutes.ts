import {lazy} from "react";

export const Home = lazy(() => import("../pages/Home/Index"));
export const SingleProduct = lazy(() => import("../pages/Product/Index"));
export const Shop = lazy(() => import("../pages/Shop/Index"))