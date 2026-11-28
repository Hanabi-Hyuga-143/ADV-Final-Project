'use client';

import { useState } from 'react';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { Search } from 'lucide-react';

const CATEGORIES = ['All', 'Espresso', 'Pour-Over', 'Cold Brew', 'Whole Beans', 'Pastries'];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.notes.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="border-b border-stone-300 pb-8 mb-8">
        <p className="text-xs uppercase tracking-widest font-semibold text-[#B85D3B] mb-2">
          Daily Bar &amp; Roastery Shelf
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#231A16] mb-4">
          Full Menu &amp; Single-Origin Beans
        </h1>
        <p className="text-stone-600 max-w-2xl">
          All espresso beverages are pulled as double shots. Whole beans can be ground to your preferred brew method upon pickup.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold border transition-colors cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#231A16] text-[#F9F6F0] border-[#231A16]'
                  : 'bg-[#FDFBF7] text-stone-700 border-stone-300 hover:border-[#231A16]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search flavor notes or drinks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-[#FDFBF7] border border-stone-300 focus:outline-none focus:border-[#231A16]"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center border border-stone-300 bg-[#FDFBF7]">
          <p className="font-serif text-xl text-[#231A16] mb-2">No matching items found</p>
          <p className="text-sm text-stone-500">Try clearing your search or switching categories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}