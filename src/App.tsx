import { Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { Home, SingleProduct, Shop } from "./routes/LazyRoutes";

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
            <Route path="newarrivals" />
            <Route path="/brands" />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
