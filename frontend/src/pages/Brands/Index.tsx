import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import type { BrandInfo } from "../../types/Products";

const BRANDS_DATA: BrandInfo[] = [
  {
    name: "Versace",
    tagline: "Bold patterns and luxury aesthetics.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&auto=format&fit=crop&q=80",
    description: "Discover Italian luxury fashion, featuring iconic baroque patterns, bold statement apparel, and high-fashion streetwear."
  },
  {
    name: "Zara",
    tagline: "Modern urban styles and daily essentials.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=80",
    description: "Explore fast-fashion and contemporary streetwear designed to keep you updated with the latest high-street trends."
  },
  {
    name: "Gucci",
    tagline: "Classic patterns and luxury fashion.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80",
    description: "A symbol of classic craftsmanship and eccentric luxury. Featuring premium leather accessories, statement coats, and knitwear."
  },
  {
    name: "Prada",
    tagline: "Minimalist designs and sophisticated cuts.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80",
    description: "Sophisticated minimalism meets urban utility. Discover clean jackets, modern nylon bags, and premium tailoring."
  },
  {
    name: "Calvin Klein",
    tagline: "Premium casual denim and underwear.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&auto=format&fit=crop&q=80",
    description: "Timeless simplicity and casual confidence. Featuring premium denim jeans, cotton basics, and modern styling."
  }
];

const Brands = () => {
  return (
    <Container className="pt-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Brands" }]} />

      <div className="mb-10 max-w-xl border-b border-line pb-8 md:max-w-none">
        <p className="eyebrow mb-3">Our partners</p>
        <h1 className="display-title text-4xl md:text-6xl">Featured Brands</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Explore custom-curated collections from global fashion houses and high-street labels.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {BRANDS_DATA.map((brand, index) => (
          <Link
            to="/shop"
            key={brand.name}
            className={`light-scope group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-4xl bg-ink p-7 text-snow ${index === 0 ? "lg:col-span-2" : ""}`}
          >
            <img
              src={brand.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover opacity-80 transition-transform duration-700 ease-out-expo group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <span className="absolute top-6 right-6 inline-flex size-11 items-center justify-center rounded-full bg-snow/15 backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
              <ArrowUpRight className="size-5" />
            </span>
            <div className="relative">
              <p className="text-sm font-medium text-snow/70">{brand.tagline}</p>
              <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight">{brand.name}</h2>
              <p className="mt-3 line-clamp-2 max-w-md text-sm leading-relaxed text-snow/70">{brand.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                Shop collection
                <span className="h-px w-6 bg-snow transition-all duration-300 group-hover:w-10" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
};

export default Brands;
