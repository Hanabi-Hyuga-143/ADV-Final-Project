'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [pickupTime, setPickupTime] = useState('In 15 minutes');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderSubmitted(true);
    clearCart();
  };

  if (orderSubmitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-[#FDFBF7] border border-stone-300 p-10">
          <CheckCircle2 className="w-12 h-12 text-[#3B5238] mx-auto mb-4" />
          <h1 className="font-serif text-3xl font-bold text-[#231A16] mb-2">
            Order Sent to the Bar
          </h1>
          <p className="text-sm text-stone-600 mb-6">
            Thank you, <span className="font-semibold text-[#231A16]">{customerName}</span>. Your order will be ready for pickup <span className="font-semibold text-[#231A16]">{pickupTime.toLowerCase()}</span>.
          </p>
          <Link
            href="/menu"
            className="inline-block px-6 py-3 bg-[#231A16] text-[#F9F6F0] text-xs uppercase tracking-widest font-semibold"
          >
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-serif text-3xl font-bold text-[#231A16] mb-8 pb-4 border-b border-stone-300">
        Pickup Checkout
      </h1>

      {items.length === 0 ? (
        <div className="bg-[#FDFBF7] border border-stone-300 p-10 text-center">
          <p className="text-stone-600 mb-4">You have no items in your order yet.</p>
          <Link
            href="/menu"
            className="inline-block px-6 py-3 bg-[#231A16] text-[#F9F6F0] text-xs uppercase tracking-widest font-semibold"
          >
            Explore Menu
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <form onSubmit={handlePlaceOrder} className="md:col-span-7 bg-[#FDFBF7] border border-stone-300 p-6 space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-stone-700 mb-2">
                Name for Cup / Order
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Marco"
                className="w-full px-4 py-2.5 text-sm bg-[#F9F6F0] border border-stone-300 focus:outline-none focus:border-[#231A16]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-stone-700 mb-2">
                Pickup Window
              </label>
              <select
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full px-4 py-2.5 text-sm bg-[#F9F6F0] border border-stone-300 focus:outline-none focus:border-[#231A16]"
              >
                <option>In 15 minutes</option>
                <option>In 30 minutes</option>
                <option>In 45 minutes</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#B85D3B] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#9E4C2E] transition-colors cursor-pointer"
            >
              Confirm Pickup Order (₱{subtotal.toFixed(2)})
            </button>
          </form>

          <div className="md:col-span-5 bg-[#FDFBF7] border border-stone-300 p-6 h-fit">
            <h2 className="font-serif text-lg font-bold mb-4 pb-2 border-b border-stone-200">
              Order Summary
            </h2>
            <ul className="space-y-3 text-sm mb-4">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-10 h-10 shrink-0 border border-stone-300 bg-stone-200">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <span className="text-stone-700">
                      {item.quantity}x {item.name} ({item.size})
                    </span>
                  </div>
                  <span className="font-mono font-medium shrink-0">
                    ₱{(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-stone-300 flex justify-between font-bold">
              <span>Total</span>
              <span className="font-mono">₱{subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}