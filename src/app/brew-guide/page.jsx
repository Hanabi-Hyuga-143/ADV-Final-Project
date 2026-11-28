'use client';

import { useState } from 'react';

const BREW_METHODS = {
  'V60 Pour-Over': { ratio: 16, grind: 'Medium-Fine (Sea Salt)', temp: '93°C', time: '2:45 – 3:15' },
  'French Press': { ratio: 15, grind: 'Coarse (Raw Sugar)', temp: '95°C', time: '4:00' },
  'AeroPress': { ratio: 14, grind: 'Fine-Medium', temp: '88°C', time: '1:45' },
  'Cold Brew Concentrate': { ratio: 8, grind: 'Extra Coarse', temp: 'Room Temp / Cold', time: '16 – 18 hrs' },
};

export default function BrewGuidePage() {
  const [method, setMethod] = useState('V60 Pour-Over');
  const [cups, setCups] = useState(2);

  const waterGrams = cups * 250;
  const coffeeGrams = Math.round(waterGrams / BREW_METHODS[method].ratio);
  const currentSpec = BREW_METHODS[method];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="border-b border-stone-300 pb-8 mb-10">
        <p className="text-xs uppercase tracking-widest font-semibold text-[#B85D3B] mb-2">
          Home Barista Utility
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#231A16] mb-3">
          Precision Brew Ratio Calculator
        </h1>
        <p className="text-stone-600">
          Dial in your exact coffee-to-water weight for our whole bean roasts.
        </p>
      </div>

      <div className="bg-[#FDFBF7] border border-stone-300 p-6 sm:p-10">
        {/* Method Selector */}
        <div className="mb-8">
          <label className="block text-xs uppercase tracking-wider font-semibold text-stone-600 mb-3">
            1. Select Brew Method
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.keys(BREW_METHODS).map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`p-3 text-xs font-semibold border text-left transition-colors cursor-pointer ${
                  method === m
                    ? 'bg-[#231A16] text-[#F9F6F0] border-[#231A16]'
                    : 'bg-[#F9F6F0] text-[#231A16] border-stone-300 hover:border-[#231A16]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Cups Slider */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="cups" className="text-xs uppercase tracking-wider font-semibold text-stone-600">
              2. Number of Cups (250ml each)
            </label>
            <span className="font-mono font-bold text-base text-[#B85D3B]">
              {cups} {cups === 1 ? 'Cup' : 'Cups'}
            </span>
          </div>
          <input
            id="cups"
            type="range"
            min={1}
            max={6}
            value={cups}
            onChange={(e) => setCups(Number(e.target.value))}
            className="w-full accent-[#B85D3B] cursor-pointer"
          />
        </div>

        {/* Calculated Output */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-[#F9F6F0] border border-stone-300">
          <div>
            <span className="text-xs uppercase text-stone-500 block">Coffee Dose</span>
            <span className="font-mono text-2xl font-bold text-[#231A16]">{coffeeGrams}g</span>
          </div>
          <div>
            <span className="text-xs uppercase text-stone-500 block">Water Weight</span>
            <span className="font-mono text-2xl font-bold text-[#231A16]">{waterGrams}g</span>
          </div>
          <div>
            <span className="text-xs uppercase text-stone-500 block">Water Temp</span>
            <span className="font-mono text-lg font-bold text-[#231A16]">{currentSpec.temp}</span>
          </div>
          <div>
            <span className="text-xs uppercase text-stone-500 block">Brew Time</span>
            <span className="font-mono text-lg font-bold text-[#231A16]">{currentSpec.time}</span>
          </div>
        </div>

        <p className="mt-4 text-xs text-stone-600 font-mono">
          Recommended Grind Size: <strong className="text-[#231A16]">{currentSpec.grind}</strong> (1:{currentSpec.ratio} ratio)
        </p>
      </div>
    </div>
  );
}