import StarRating from "./StarRatings"
import { useNavigate } from "react-router-dom"

interface productProps {
  items: {
    id: number,
    image: string,
    title: string,
    rating: number,
    price: number | string
  }
}

const ProductCard = ({ items }: productProps) => {
  const { id, image, title, rating, price } = items
  const navigate = useNavigate();
  return (
    <>
      <div key={id} className="cursor-pointer group" onClick={() => { navigate(`/product/${id}`) }}>
        <img src={image} alt="" className="h-[298px] w-[295px] rounded-[20px] transition-transform duration-300 group-hover:scale-[1.02]" />
        <div className="mt-4 gap-2 flex flex-col">
          <p>{title}</p>
          <div className="flex gap-2 items-center">
            <StarRating rating={rating} maxstars={5} />
          </div>
          <p>{price}</p>
        </div>
      </div>

    </ >
  )
}

export default ProductCard