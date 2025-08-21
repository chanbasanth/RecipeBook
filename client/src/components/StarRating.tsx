import { Star, StarHalf } from "lucide-react";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
}

export function StarRating({ rating, maxStars = 5 }: StarRatingProps) {
  const stars = [];
  
  for (let i = 1; i <= maxStars; i++) {
    if (rating >= i) {
      // Full star
      stars.push(
        <Star key={i} className="h-4 w-4 fill-orange-400 text-orange-400" />
      );
    } else if (rating >= i - 0.5) {
      // Half star
      stars.push(
        <StarHalf key={i} className="h-4 w-4 fill-orange-400 text-orange-400" />
      );
    } else {
      // Empty star
      stars.push(
        <Star key={i} className="h-4 w-4 text-gray-300" />
      );
    }
  }
  
  return (
    <div className="flex items-center" data-testid="star-rating">
      {stars}
    </div>
  );
}
