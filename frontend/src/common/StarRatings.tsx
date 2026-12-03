import { Star } from "lucide-react";
import type { StarRatingProps } from "../types/Common";

const StarRating = (props: StarRatingProps) => {
  const { rating, maxstars = 5, showRating } = props
  const cleanRating = Number(rating) || 0

  return (
    <div className="flex items-center gap-2" aria-label={`Rated ${cleanRating} out of ${maxstars}`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: maxstars }).map((_, index) => {
          const fill = Math.max(0, Math.min(1, cleanRating - index));

          return (
            <span key={index} className="relative inline-flex size-4" aria-hidden="true">
              <Star className="size-4 fill-line text-line" strokeWidth={0} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className="size-4 fill-amber-400 text-amber-400" strokeWidth={0} />
              </span>
            </span>
          );
        })}
      </div>
      {showRating && (
        <span className="text-[13px] text-muted tabular-nums">
          <span className="font-medium text-ink">{cleanRating}</span>/{maxstars}
        </span>
      )}
    </div>
  )

}

export default StarRating
