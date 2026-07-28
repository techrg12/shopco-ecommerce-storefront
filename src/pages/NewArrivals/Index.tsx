import Container from "../../common/Container";
import ProductCard from "../../common/ProductCard";
import { useProducts } from "../../hooks/useProducts";

const NewArrivals = () => {
  const { data: products, isLoading } = useProducts();

  if (isLoading) {
    return (
      <Container className="py-12">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
          <span className="ml-3 text-neutral-500 font-medium">Loading New Arrivals...</span>
        </div>
      </Container>
    );
  }

  // Display all products as static layout (no active sorting logic)
  const productsList = products ? [...products] : [];

  return (
    <Container className="py-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex text-sm text-neutral-500 gap-2 mb-4 font-medium">
        <a href="/" className="hover:text-black transition-colors">Home</a>
        <span>/</span>
        <span className="text-black font-semibold">New Arrivals</span>
      </nav>

      {/* Header and Sorting (Presentational) */}
      <div className="border-b border-neutral-100 pb-6 mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-black tracking-tight uppercase">
            New Arrivals
          </h1>
          <p className="text-neutral-500 text-sm sm:text-base mt-1.5 max-w-xl">
            Discover the latest trends in streetwear, casual tees, and premium styling curated just for you.
          </p>
        </div>
        
        <div className="flex items-center gap-3 self-start md:self-auto">
          <span className="text-sm font-semibold text-neutral-500 whitespace-nowrap">Sort by:</span>
          <select
            defaultValue="newest"
            className="px-4 py-2 border border-neutral-200 rounded-full text-sm font-medium text-black focus:outline-none focus:ring-1 focus:ring-black cursor-pointer bg-white"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {productsList.length === 0 ? (
        <div className="text-center py-20 bg-neutral-50 rounded-3xl">
          <p className="text-neutral-500 font-medium">No new arrivals found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {productsList.map((product) => (
            <div key={product.id} className="cursor-pointer hover:scale-[1.01] transition-transform duration-300">
              <ProductCard items={product} />
            </div>
          ))}
        </div>
      )}
    </Container>
  );
};

export default NewArrivals;
