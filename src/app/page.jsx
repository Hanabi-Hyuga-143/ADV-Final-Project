import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { ArrowRight, Coffee, Flame, Scale } from 'lucide-react';

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <div>
      {/* Editorial Hero Section */}
      <section className="border-b border-stone-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#B85D3B] mb-4">
              Harvest Season 2026 • Direct Trade Roastery
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#231A16] leading-[1.1] mb-6">
              Crafted from high-altitude Philippine soil to your morning cup.
            </h1>
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-xl mb-8">
              We roast in small batches every Tuesday and Friday, highlighting the distinct terroir of Mindanao and Cordillera coffee farms without masking the bean.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#231A16] text-[#F9F6F0] text-xs uppercase tracking-widest font-semibold hover:bg-[#3A2C25] transition-colors"
              >
                Order Drinks &amp; Beans
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/brew-guide"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#231A16] text-[#231A16] text-xs uppercase tracking-widest font-semibold hover:bg-stone-200/60 transition-colors"
              >
                Interactive Brew Ratio Tool
              </Link>
            </div>
          </div>

          {/* Structured Roastery Feature Card with Photo */}
          <div className="lg:col-span-5 bg-[#FDFBF7] border border-stone-300">
            <div className="relative aspect-[16/10] w-full border-b border-stone-300 bg-stone-200">
              <Image
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
                alt="Freshly brewed specialty coffee pour-over at Kape & Terroir"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="border-b border-stone-300 pb-3 mb-4 flex justify-between items-center">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  Lot #042 — Current Feature
                </span>
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-[#E9EFE6] text-[#3B5238] border border-[#C6D4C1]">
                  Fresh Roast
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#231A16] mb-2">
                Mt. Apo Honey Process
              </h2>
              <p className="text-sm text-stone-600 mb-5">
                Grown at 1,550 MASL in Bansalan, Davao del Sur. Fermented with 40% mucilage intact for stone-fruit sweetness.
              </p>
              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-stone-200 text-sm">
                <div>
                  <dt className="text-xs text-stone-500 uppercase">Varietal</dt>
                  <dd className="font-medium text-[#231A16] mt-0.5">Catimor &amp; Typica</dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-500 uppercase">Roast Profile</dt>
                  <dd className="font-medium text-[#231A16] mt-0.5">Light-Medium Filter</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Strip */}
      <section className="border-b border-stone-300 bg-[#FDFBF7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-stone-300">
          <div className="pt-4 md:pt-0 md:pr-8">
            <Flame className="w-5 h-5 text-[#B85D3B] mb-3" />
            <h3 className="font-serif text-lg font-bold mb-1">Small-Batch Roasted</h3>
            <p className="text-sm text-stone-600">
              Every bag is stamped with its exact roast date and rested for peak flavor development.
            </p>
          </div>
          <div className="pt-6 md:pt-0 md:px-8">
            <Coffee className="w-5 h-5 text-[#B85D3B] mb-3" />
            <h3 className="font-serif text-lg font-bold mb-1">Dialed-In Espresso</h3>
            <p className="text-sm text-stone-600">
              Pulled on precision temperature-controlled machines with locally sourced dairy and oat milk.
            </p>
          </div>
          <div className="pt-6 md:pt-0 md:pl-8">
            <Scale className="w-5 h-5 text-[#B85D3B] mb-3" />
            <h3 className="font-serif text-lg font-bold mb-1">Transparent Sourcing</h3>
            <p className="text-sm text-stone-600">
              We partner directly with smallholder washing stations above farm-gate market rates.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#B85D3B] mb-2">
              Barista Selections
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#231A16]">
              Signature Menu Highlights
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-sm font-semibold text-[#231A16] underline underline-offset-4 hover:text-[#B85D3B]"
          >
            View Full Menu &amp; Pastries →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}