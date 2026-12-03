import { ArrowRight, ArrowUpRight, BadgeCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import Banner from "./Banner";
import brand from "../../assets/images/barnd.png";
import brand1 from "../../assets/images/barnd1.png";
import brand2 from "../../assets/images/barnd2.png";
import brand3 from "../../assets/images/barnd3.png";
import brand4 from "../../assets/images/barnd4.png";
import Container from "../../common/Container";
import StarRating from "../../common/StarRatings";
import category1 from "../../assets/images/category1.png"
import category2 from "../../assets/images/category2.png"
import category3 from "../../assets/images/category3.png"
import category4 from "../../assets/images/category4.png"
import ProductCard from "../../common/ProductCard";
import SectionHeading from "../../common/SectionHeading";
import ProductCardSkeleton from "../../common/ProductCardSkeleton";
import RecentlyViewed from "../../common/RecentlyViewed";
import { useProducts } from "../../hooks/useProducts";
import { sortProducts } from "../../utils/productFilters";
import { useMemo } from "react";

const brands = [
  { src: brand, alt: "Versace" },
  { src: brand4, alt: "Zara" },
  { src: brand2, alt: "Gucci" },
  { src: brand1, alt: "Prada" },
  { src: brand3, alt: "Calvin Klein" },
];

const dressStyles = [
  { label: "Casual", image: category1, to: "/shop?style=casual", span: "lg:col-span-1" },
  { label: "Partywear", image: category3, to: "/shop?style=party", span: "lg:col-span-2" },
  { label: "Formal", image: category2, to: "/shop?style=formal", span: "lg:col-span-2" },
  { label: "Gym", image: category4, to: "/shop?style=gym", span: "lg:col-span-1" },
];

const perks = [
  { icon: Truck, title: "Free delivery", text: "On all orders over $100" },
  { icon: RotateCcw, title: "30-day returns", text: "Hassle-free exchanges" },
  { icon: ShieldCheck, title: "Secure checkout", text: "Encrypted payments" },
];

const ViewAllLink = ({ to }: { to: string }) => (
  <Link to={to} className="btn btn-outline group">
    View all
    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
  </Link>
);

const Home = () => {
  const { data = [], isLoading } = useProducts();
  const newArrivals = useMemo(() => sortProducts(data, "newest").slice(0, 4), [data]);
  const topSelling = useMemo(() => sortProducts(data, "rating").slice(0, 4), [data]);
  const skeletons = Array.from({ length: 4 }).map((_, index) => <ProductCardSkeleton key={index} />);

  const userComments = [
    {
      rating: 5,
      name: "Sarah M",
      comments: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
    },
    {
      rating: 5,
      name: "John D",
      comments: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."
    },
    {
      rating: 5,
      name: "Lila M",
      comments: "The quality of the fabric is excellent, and the fit is perfect. I love how comfortable and stylish the clothes are. Highly recommended!"
    },

  ]

  return (
    <>
      <Banner />

      {/* Brand marquee */}
      <Container className="mt-4">
        <div className="light-scope group relative overflow-hidden rounded-3xl bg-ink py-8 md:py-10">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
          <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
            {[...brands, ...brands].map((item, index) => (
              <img
                key={`${item.alt}-${index}`}
                src={item.src}
                alt={index < brands.length ? item.alt : ""}
                aria-hidden={index >= brands.length}
                className="mx-10 h-6 w-auto opacity-90 md:mx-16 md:h-8"
              />
            ))}
          </div>
        </div>
      </Container>

      {/* New Arrival section */}
      <section className="py-20 md:py-24">
        <Container>
          <SectionHeading eyebrow="Just dropped" title="New Arrivals" action={<ViewAllLink to="/newarrivals" />} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {isLoading ? skeletons : newArrivals.map((item) => (
              <ProductCard items={item} key={item.id} />
            ))}
          </div>
        </Container>
      </section>

      {/* Top Selling section */}
      <section className="border-t border-line py-20 md:py-24">
        <Container>
          <SectionHeading eyebrow="Customer favourites" title="Top Selling" action={<ViewAllLink to="/shop?sort=rating" />} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {isLoading ? skeletons : topSelling.map((item) => (
              <ProductCard items={item} key={item.id} />
            ))}
          </div>
        </Container>
      </section>

      {/* Browse by dress style */}
      <section className="pb-20 md:pb-24">
        <Container>
          <div className="rounded-5xl bg-mist px-4 py-12 sm:px-8 md:px-14 md:py-16">
            <SectionHeading
              align="center"
              eyebrow="Curated edits"
              title="Browse by dress style"
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
              {dressStyles.map((style) => (
                <Link
                  key={style.label}
                  to={style.to}
                  className={`light-scope group relative min-h-[220px] overflow-hidden rounded-3xl bg-white md:min-h-[289px] ${style.span}`}
                >
                  <img
                    src={style.image}
                    alt=""
                    className="absolute inset-0 size-full object-cover object-right transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                  <span className="absolute top-6 left-6 font-display text-3xl font-bold tracking-tight md:top-7 md:left-8 md:text-4xl">
                    {style.label}
                  </span>
                  <span className="absolute bottom-5 left-6 inline-flex size-11 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:rotate-45 md:left-8">
                    <ArrowUpRight className="size-5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Perks */}
      <section>
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {perks.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card flex items-center gap-4 p-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-mist">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Our happy customers */}
      <section className="pt-20 md:pt-24">
        <Container>
          <SectionHeading eyebrow="Reviews" title="Our happy customers" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {userComments.map((items) => {
              return (
                <figure className="card flex flex-col p-7 transition-shadow duration-300 hover:shadow-float" key={items.name}>
                  <StarRating rating={items.rating} maxstars={5} showRating={false} />
                  <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/70">
                    “{items.comments}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    <span className="flex size-10 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-white">
                      {items.name.charAt(0)}
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      {items.name}
                      <BadgeCheck className="size-4 fill-success text-snow" aria-label="Verified buyer" />
                    </span>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </Container>
      </section>

      <Container>
        <RecentlyViewed className="pt-20 md:pt-24" />
      </Container>
    </>
  );
};

export default Home;
