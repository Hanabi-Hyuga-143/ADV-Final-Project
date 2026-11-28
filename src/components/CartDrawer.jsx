'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { X, Plus, Minus, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="w-full max-w-md bg-[#F9F6F0] h-full flex flex-col border-l border-stone-300">
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-300 flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#231A16]">Your Order Bag</h2>
          <button
            onClick={closeCart}
            className="p-1.5 text-stone-600 hover:text-[#231A16] cursor-pointer"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-stone-200">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-lg text-stone-700 mb-2">Your bag is empty</p>
              <p className="text-sm text-stone-500 mb-6">
                Explore our single-origin pour-overs, espresso drinks, and freshly baked pastries.
              </p>
              <button
                onClick={closeCart}
                className="px-5 py-2.5 text-xs uppercase tracking-wider font-semibold bg-[#231A16] text-[#F9F6F0] cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.id}-${item.size}`} className="py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 shrink-0 border border-stone-300 bg-stone-200">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-[#231A16]">{item.name}</h4>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {['Espresso', 'Pour-Over', 'Cold Brew'].includes(item.category)
                        ? `Size: ${item.size}`
                        : item.category}
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#231A16] mt-1">
                      ₱{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center border border-stone-300 h-8 shrink-0 bg-[#FDFBF7]">
                  <button
                    onClick={() => updateQuantity(item.id, item.size, -1)}
                    className="px-2 h-full text-stone-600 hover:text-[#231A16] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-2 text-xs font-mono font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.size, 1)}
                    className="px-2 h-full text-stone-600 hover:text-[#231A16] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-stone-300 bg-[#FDFBF7]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-stone-600">Subtotal</span>
              <span className="font-mono text-lg font-bold text-[#231A16]">
                ₱{subtotal.toFixed(2)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full py-3.5 px-6 bg-[#231A16] text-[#F9F6F0] hover:bg-[#3A2C25] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}