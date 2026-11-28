'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';

const NAV_LINKS = [
  { href: '/', label: 'Roastery' },
  { href: '/menu', label: 'Menu & Beans' },
  { href: '/brew-guide', label: 'Brew Calculator' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F9F6F0] border-b border-stone-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="w-3 h-3 rounded-full bg-[#B85D3B]" />
          <span className="font-serif text-xl font-bold tracking-tight text-[#231A16]">
            KAPE &amp; TERROIR
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors pb-1 border-b-2 ${
                  isActive
                    ? 'border-[#B85D3B] text-[#231A16]'
                    : 'border-transparent text-stone-600 hover:text-[#231A16]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={openCart}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#231A16] text-[#F9F6F0] hover:bg-[#3A2C25] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Bag ({totalItems})</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#231A16] border border-stone-300"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-[#F9F6F0] border-b border-stone-300 px-4 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium py-1.5 ${
                pathname === link.href ? 'text-[#B85D3B] font-semibold' : 'text-stone-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}