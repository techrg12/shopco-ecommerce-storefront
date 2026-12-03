import { Suspense } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import PageLoader from "./common/PageLoader";
import { Home, SingleProduct, Shop, PageNotFound, Cart, Checkout, Login, CreateAccount, ForgotPassword, NewArrivals, Brands, ContactUs, ComingSoon, Profile, Wishlist, OrderConfirmation } from "./routes/LazyRoutes";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<SingleProduct />} />
            <Route path="/newarrivals" element={<NewArrivals />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order/:orderId" element={<OrderConfirmation />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/account" element={<Profile />} />
            <Route path="/orders" element={<Navigate to="/account?tab=orders" replace />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/coming-soon" element={<ComingSoon />} />

            {/* Footer Pages mapping to ComingSoon */}
            <Route path="/about" element={<ComingSoon />} />
            <Route path="/features" element={<ComingSoon />} />
            <Route path="/work" element={<ComingSoon />} />
            <Route path="/career" element={<ComingSoon />} />
            <Route path="/delivery-details" element={<ComingSoon />} />
            <Route path="/terms" element={<ComingSoon />} />
            <Route path="/privacy" element={<ComingSoon />} />
            <Route path="/manage-deliveries" element={<ComingSoon />} />
            <Route path="/payments" element={<ComingSoon />} />
            <Route path="/ebooks" element={<ComingSoon />} />
            <Route path="/tutorials" element={<ComingSoon />} />
            <Route path="/blog" element={<ComingSoon />} />
            <Route path="/youtube" element={<ComingSoon />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<CreateAccount />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            {/* Admin routes */}

            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
