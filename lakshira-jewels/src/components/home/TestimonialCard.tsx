import type { Testimonial } from '@/types';
import StarRating from './StarRating';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <div className="bg-ivory-background/5 p-6 rounded-lg border border-gold-accent/20 h-full flex flex-col shadow-lg">
      <div className="flex items-center mb-4">
        <StarRating rating={testimonial.rating} />
      </div>
      <blockquote className="text-ivory-background/90 mb-4 italic flex-grow">
        <p>"{testimonial.text}"</p>
      </blockquote>
      <div>
        <p className="font-semibold text-gold-accent">{testimonial.name}</p>
        <p className="text-sm text-ivory-background/70">{testimonial.location}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
