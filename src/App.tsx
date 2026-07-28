import { Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
<<<<<<< Updated upstream
import { Home, SingleProduct, Shop } from "./routes/LazyRoutes";
=======
import { Home, SingleProduct, Shop, PageNotFound, Cart, Login, CreateAccount, NewArrivals, Brands, ContactUs } from "./routes/LazyRoutes";
>>>>>>> Stashed changes

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={
          <div>
            <p className="text-center py-5 ">Loading...</p>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<SingleProduct />} />
<<<<<<< Updated upstream
            <Route path="newarrivals" />
            <Route path="/brands" />
=======
            <Route path="/newarrivals" element={<NewArrivals />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="*" element={<PageNotFound />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<CreateAccount />} />
            {/* Admin routes */}


>>>>>>> Stashed changes
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
