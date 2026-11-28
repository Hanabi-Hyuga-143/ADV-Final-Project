'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { Plus } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const isDrink = ['Espresso', 'Pour-Over', 'Cold Brew'].includes(product.category);
  const [size, setSize] = useState('Regular');

  const displayPrice = size === 'Large' ? product.price + 25 : product.price;

  return (
    <article className="group flex flex-col justify-between bg-[#FDFBF7] border border-stone-300 transition-colors hover:border-[#231A16]">
      <div>
        {/* Product Photo */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-stone-300 bg-stone-200">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] uppercase tracking-widest font-semibold bg-[#F9F6F0] text-[#231A16] border border-stone-300">
            {product.category}
          </span>
        </div>

        {/* Card Copy */}
        <div className="p-6 pb-4">
          {product.origin && (
            <p className="text-xs text-stone-500 font-mono mb-1">{product.origin}</p>
          )}

          <h3 className="font-serif text-xl font-bold text-[#231A16] mb-1">
            {product.name}
          </h3>

          <p className="text-xs font-medium text-[#B85D3B] mb-3 pb-3 border-b border-stone-200">
            {product.notes}
          </p>

          <p className="text-sm text-stone-700 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="px-6 pb-6 pt-3 flex flex-col gap-3">
        {isDrink && (
          <div className="flex items-center gap-2">
            {['Regular', 'Large'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                className={`flex-1 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  size === option
                    ? 'bg-[#231A16] text-[#F9F6F0] border-[#231A16]'
                    : 'bg-transparent text-stone-700 border-stone-300 hover:border-stone-500'
                }`}
              >
                {option} {option === 'Large' && '(+₱25)'}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-stone-200">
          <span className="font-mono text-base font-semibold text-[#231A16]">
            ₱{displayPrice.toFixed(2)}
          </span>
          <button
            type="button"
            onClick={() => addToCart(product, size)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wider font-semibold bg-[#B85D3B] text-white hover:bg-[#9E4C2E] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add to Order
          </button>
        </div>
      </div>
    </article>
  );
}