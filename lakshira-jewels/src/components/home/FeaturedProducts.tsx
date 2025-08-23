'use client';

import { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';
import type { Product } from '@/types';

const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        // Take the first 4 products as "featured"
        setProducts(data.slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-deep-green">Featured Products</h2>
          <p className="text-lg text-deep-green/80 mt-2">Handpicked for the spotlight.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Skeleton Loader */}
            {[...Array(4)].map((_, i) => (
              <div key={i} className="border border-gold-accent/10 rounded-lg p-4">
                <div className="bg-gray-200 h-64 w-full rounded-md animate-pulse"></div>
                <div className="mt-4 h-6 w-3/4 bg-gray-200 rounded-md animate-pulse"></div>
                <div className="mt-2 h-8 w-1/2 bg-gray-200 rounded-md animate-pulse"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
