import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom"
import type { ProductCardProps } from "../types/Products";
import StarRating from "./StarRatings"
import WishlistButton from "./WishlistButton";

const ProductCard = ({ items }: ProductCardProps) => {
  const { id, image, title, rating, price, category } = items
  return (
    <div className="group relative">
      <Link to={`/product/${id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
          />
          <div className="absolute inset-0 rounded-3xl ring-1 ring-black/5 ring-inset" />
          <span className="light-scope absolute right-3 bottom-3 inline-flex size-10 translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-[18px]" />
          </span>
          {category && (
            <span className="light-scope absolute top-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-medium text-ink backdrop-blur">
              {category}
            </span>
          )}
        </div>
        <div className="mt-4 flex flex-col gap-1.5 px-1">
          <h3 className="line-clamp-1 text-[15px] font-medium text-ink">{title}</h3>
          <StarRating rating={rating} maxstars={5} showRating />
          <p className="font-display text-lg font-bold tabular-nums">${price}</p>
        </div>
      </Link>
      <WishlistButton
        productId={id}
        productTitle={title}
        className="light-scope absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-white/85 text-ink backdrop-blur transition-colors hover:bg-white"
      />
    </div>
  )
}

export default ProductCard
