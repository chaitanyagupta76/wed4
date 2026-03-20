export default function Venue({ data, t }: { data: any; t: any }) {
  return (
    <section className="section-parchment w-full relative overflow-visible">
      {/* Balloon on left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 md:w-56 pointer-events-none z-0 mix-blend-multiply opacity-80 md:opacity-100 -translate-x-12 md:translate-x-0 hidden sm:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/air-balloon.png" alt="" className="w-full h-auto" />
      </div>
      {/* Castle on right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-36 md:w-60 pointer-events-none z-0 mix-blend-multiply opacity-80 md:opacity-100 translate-x-12 md:translate-x-0 hidden sm:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/castle.png" alt="" className="w-full h-auto" />
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold italic mb-1">
          {t.title}
        </h2>
        <div className="gold-divider" />

        <div className="flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-stretch text-[#3a2a1a] mb-8 w-full px-4">
          {/* Wedding */}
          <div className="flex-1 bg-gradient-to-b from-[#fdf5e6]/90 to-[#f5edd5]/90 p-8 rounded-2xl border-2 border-[#d4af37]/40 shadow-xl w-full max-w-sm mx-auto flex flex-col justify-between items-center text-center transform transition duration-300 hover:-translate-y-1">
            <div className="w-full">
              <h3 className="text-3xl font-bold mb-3 text-[#5a4a3a]" style={{ fontFamily: 'var(--font-serif)' }}>{t.wedding?.name}</h3>
              <div className="w-16 h-[2px] bg-[#d4af37] mx-auto mb-4 opacity-70"></div>
              <p className="text-lg font-medium mb-1 text-[#3a2a1a]">{t.wedding?.place}</p>
              <p className="text-sm opacity-80 mb-8 tracking-wide uppercase">{t.wedding?.time}</p>
            </div>
            <a href={data.wedding.mapLink} target="_blank" rel="noopener noreferrer" className="btn-gold w-full max-w-[200px] text-sm py-3 shadow-md hover:shadow-lg">
              {t.cta}
            </a>
          </div>

          {/* Reception */}
          <div className="flex-1 bg-gradient-to-b from-[#fdf5e6]/90 to-[#f5edd5]/90 p-8 rounded-2xl border-2 border-[#d4af37]/40 shadow-xl w-full max-w-sm mx-auto flex flex-col justify-between items-center text-center transform transition duration-300 hover:-translate-y-1">
            <div className="w-full">
              <h3 className="text-3xl font-bold mb-3 text-[#5a4a3a]" style={{ fontFamily: 'var(--font-serif)' }}>{t.reception?.name}</h3>
              <div className="w-16 h-[2px] bg-[#d4af37] mx-auto mb-4 opacity-70"></div>
              <p className="text-lg font-medium mb-1 text-[#3a2a1a]">{t.reception?.place}</p>
              <p className="text-sm opacity-80 mb-8 tracking-wide uppercase">{t.reception?.time}</p>
            </div>
            <a href={data.reception.mapLink} target="_blank" rel="noopener noreferrer" className="btn-gold w-full max-w-[200px] text-sm py-3 shadow-md hover:shadow-lg">
              {t.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
