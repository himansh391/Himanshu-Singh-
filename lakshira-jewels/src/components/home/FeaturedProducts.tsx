import ProductCard from '../ProductCard';
import type { Product } from '@/types';

const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'Royal Kundan Necklace Set',
    href: '/product/royal-kundan-necklace-set',
    image: 'https://placehold.co/400x400/F9F6F1/6A0F1A?text=Kundan+Set',
    price: 4999,
    mrp: 7999,
    discount: 37,
  },
  {
    id: '2',
    name: 'Emerald Bloom Jhumkas',
    href: '/product/emerald-bloom-jhumkas',
    image: 'https://placehold.co/400x400/F9F6F1/0F3D3E?text=Jhumkas',
    price: 1899,
    mrp: 2999,
    discount: 37,
  },
  {
    id: '3',
    name: 'Modern Gold-Plated Hoops',
    href: '/product/modern-gold-plated-hoops',
    image: 'https://placehold.co/400x400/F9F6F1/C9A227?text=Hoops',
    price: 1299,
    mrp: 1999,
    discount: 35,
  },
  {
    id: '4',
    name: 'Minimalist Pearl Bracelet',
    href: '/product/minimalist-pearl-bracelet',
    image: 'https://placehold.co/400x400/F9F6F1/0F3D3E?text=Bracelet',
    price: 999,
    mrp: 1499,
    discount: 33,
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-deep-green">Featured Products</h2>
          <p className="text-lg text-deep-green/80 mt-2">Handpicked for the spotlight.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
