export default function Footer() {
  return (
    <footer className="bg-[#231A16] text-[#E6DFD3] border-t border-stone-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#F9F6F0] mb-3">
            KAPE &amp; TERROIR
          </h3>
          <p className="text-sm text-stone-400 leading-relaxed">
            Small-batch specialty coffee roasters sourcing traceable Philippine Arabica from Mt. Apo, Bukidnon, and Benguet.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest font-semibold text-[#B85D3B] mb-3">
            Roastery Hours
          </h4>
          <p className="text-sm text-stone-300">Monday – Friday: 7:00 AM – 8:00 PM</p>
          <p className="text-sm text-stone-300 mt-1">Saturday – Sunday: 7:30 AM – 9:00 PM</p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest font-semibold text-[#B85D3B] mb-3">
            Visit the Bar
          </h4>
          <p className="text-sm text-stone-300">Torres Street, Poblacion District</p>
          <p className="text-sm text-stone-300 mt-1">Davao City, Philippines</p>
        </div>
      </div>
    </footer>
  );
}