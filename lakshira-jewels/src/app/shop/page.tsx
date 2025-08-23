'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types';

// Dummy data for filter options - in a real app, this would be generated dynamically
const filterOptions = {
  collections: ['Bridal', 'Heritage', 'Modern Elegance', 'Everyday Luxe'],
  materials: ['Kundan', 'Gold-plated', 'Pearls', 'German Silver'],
  occasion: ['Wedding', 'Festive', 'Party', 'Casual', 'Workwear'],
};

const ShopPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const renderProductGrid = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="border border-gold-accent/10 rounded-lg p-4 bg-white">
              <div className="bg-gray-200 h-64 w-full rounded-md animate-pulse"></div>
              <div className="mt-4 h-6 w-3/4 bg-gray-200 rounded-md animate-pulse"></div>
              <div className="mt-2 h-8 w-1/2 bg-gray-200 rounded-md animate-pulse"></div>
            </div>
          ))}
        </div>
      );
    }
    if (error) return <div className="text-center text-red-500"><p>Error: {error}</p></div>;
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-ivory-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-deep-green">Shop All</h1>
          <p className="text-lg text-deep-green/80 mt-2">Discover our curated collection of exquisite jewellery.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-1/4 lg:w-1/5">
            <div className="sticky top-24">
              <h2 className="text-2xl font-serif text-deep-green mb-6">Filters</h2>
              {Object.entries(filterOptions).map(([key, values]) => (
                <div key={key} className="mb-6">
                  <h3 className="font-semibold text-lg text-deep-green capitalize mb-3 border-b border-gold-accent/20 pb-2">{key}</h3>
                  <div className="space-y-2">
                    {values.map(value => (
                      <label key={value} className="flex items-center">
                        <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-gold-accent focus:ring-gold-accent" />
                        <span className="ml-3 text-deep-green/90">{value}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Products Grid */}
          <main className="w-full md:w-3/4 lg:w-4/5">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gold-accent/20">
              <p className="text-deep-green/90">{loading ? 'Loading...' : `${products.length} Products`}</p>
              <div>
                <label htmlFor="sort" className="sr-only">Sort by</label>
                <select id="sort" className="rounded-md border-gray-300 shadow-sm focus:border-gold-accent focus:ring-gold-accent">
                  <option>Sort by relevance</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Arrivals</option>
                </select>
              </div>
            </div>
            {renderProductGrid()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
