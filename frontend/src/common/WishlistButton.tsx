import { Heart } from "lucide-react";
import { toast } from "sonner";
import { useWishlistStore } from "../stores/useWishlistStore";

interface WishlistButtonProps {
  productId: number;
  productTitle: string;
  className?: string;
  showLabel?: boolean;
}

const WishlistButton = ({ productId, productTitle, className = "", showLabel = false }: WishlistButtonProps) => {
  const isSaved = useWishlistStore((state) => state.ids.includes(productId));
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  const handleClick = () => {
    const added = toggleWishlist(productId);
    toast.success(added ? "Saved to wishlist" : "Removed from wishlist", { description: productTitle });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      aria-label={isSaved ? `Remove ${productTitle} from wishlist` : `Save ${productTitle} to wishlist`}
      className={className}
    >
      <Heart className={`size-[18px] transition-all duration-200 ${isSaved ? "scale-110 fill-accent text-accent" : ""}`} />
      {showLabel && <span>{isSaved ? "Saved" : "Save"}</span>}
    </button>
  );
};

export default WishlistButton;
