
import Container from "../../common/Container";
import ProductCard from "../../common/ProductCard";
import ProductFilter from "../../common/ProductFilter";
import { useProducts } from "../../hooks/useProducts";

const Index = () => {
  const { data, isLoading } = useProducts();

  return (
    <>
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
          {/* Filter section */}
          <ProductFilter />
          {/* Product list section */}
          <div className="col-span-1 lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <h1 className="text-[32px] font-bold text-black">Shop</h1>
              <p className="text-[#000]/60">Showing 1-10 of 100 Products
                Sort by: <span className="font-bold text-black">Most Popular</span></p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
              {data?.map((item) => (
                <ProductCard items={item} key={item.id} />
              ))
              }
            </div>
          </div>
        </div>
      </Container >
    </ >
  )
}

export default Index    