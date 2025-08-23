import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="group relative border border-gold-accent/10 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-gold-accent/40 flex flex-col bg-white">
      <Link href={`/product/${product.slug}`} className="flex flex-col flex-grow">
        <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={400}
            height={400}
            className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-lg font-serif text-deep-green truncate flex-grow">
            {product.name}
          </h3>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-xl font-semibold text-royal-maroon">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            <p className="text-sm text-gray-500 line-through">
              ₹{product.mrp.toLocaleString('en-IN')}
            </p>
            {product.discount && (
               <p className="text-sm font-semibold text-green-700">
                 ({product.discount}% off)
               </p>
            )}
          </div>
        </div>
      </Link>
      <div className="p-4 pt-0 mt-auto">
        <button className="w-full bg-deep-green text-ivory-background py-2 rounded-md font-semibold hover:bg-gold-accent hover:text-deep-green transition-colors duration-300">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
