import StarIcon from '../icons/StarIcon';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
}

const StarRating = ({ rating, maxRating = 5 }: StarRatingProps) => {
  return (
    <div className="flex items-center">
      {[...Array(maxRating)].map((_, index) => (
        <StarIcon
          key={index}
          className={`h-5 w-5 ${
            index < rating ? 'text-gold-accent fill-gold-accent' : 'text-ivory-background/50'
          }`}
        />
      ))}
    </div>
  );
};

export default StarRating;
