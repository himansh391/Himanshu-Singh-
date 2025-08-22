import TestimonialCard from './TestimonialCard';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Mumbai, MH',
    rating: 5,
    text: 'The necklace I bought is absolutely stunning! The craftsmanship is top-notch and it looks even more beautiful in person. I received so many compliments at the wedding.',
  },
  {
    id: '2',
    name: 'Ananya Reddy',
    location: 'Hyderabad, TS',
    rating: 5,
    text: 'I am in love with my jhumkas. They have a traditional feel but are so elegant and modern. The packaging was beautiful and delivery was quick. Highly recommend!',
  },
  {
    id: '3',
    name: 'Sameera Khan',
    location: 'Delhi, DL',
    rating: 4,
    text: 'A beautiful piece of jewellery. It feels very luxurious. I wish the earrings were a little lighter, but the design is worth it. Will be shopping here again for sure.',
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-deep-green text-ivory-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-ivory-background">What Our Customers Say</h2>
          <p className="text-lg text-ivory-background/80 mt-2">Stories of elegance and delight.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
