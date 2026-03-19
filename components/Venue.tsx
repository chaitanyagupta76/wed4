export default function Venue({ data, t }: { data: any; t: any }) {
  return (
    <section className="section-parchment w-full relative overflow-visible">
      {/* Balloon on left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 md:-translate-x-4 w-28 md:w-44 pointer-events-none z-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/air-balloon.png" alt="" className="w-full h-auto opacity-80" />
      </div>
      {/* Castle on right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 md:translate-x-4 w-32 md:w-52 pointer-events-none z-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/castle.png" alt="" className="w-full h-auto opacity-80" />
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold italic mb-1">
          {t.title}
        </h2>
        <div className="gold-divider" />

        <p className="text-sm md:text-base mb-6 max-w-md mx-auto" style={{ color: '#5a4a3a' }}>
          Wedding venue, an enchanting venue where our love story will be celebrated in a beautiful way.
        </p>

        <a href={data.mapLink} target="_blank" rel="noopener noreferrer" className="btn-gold">
          {t.cta}
        </a>
      </div>
    </section>
  );
}
