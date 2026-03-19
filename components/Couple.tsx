export default function Couple({ data, t }: { data: any; t: any }) {
  return (
    <section className="section-parchment w-full">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center font-bold italic mb-1">
          {t.title}
        </h2>
        <div className="gold-divider" />

        <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
          {/* Groom */}
          <div className="flex flex-row items-start gap-4 flex-1">
            <div className="w-32 h-44 md:w-40 md:h-52 rounded-t-full overflow-hidden border-3 flex-shrink-0 shadow-lg"
              style={{ borderColor: '#d4af37' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.groom.image} alt={data.groom.name} className="w-full h-full object-cover" />
            </div>
            <div className="pt-2">
              <h3 className="text-xl md:text-2xl font-bold mb-2">{data.groom.name}</h3>
              <p className="text-sm md:text-base leading-relaxed" style={{ color: '#5a4a3a' }}>
                {t.groomBio}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px self-stretch" style={{ background: 'linear-gradient(180deg, transparent, #d4af37, transparent)' }} />

          {/* Bride */}
          <div className="flex flex-row-reverse md:flex-row items-start gap-4 flex-1">
            <div className="pt-2 text-right md:text-right">
              <h3 className="text-xl md:text-2xl font-bold mb-2">{data.bride.name}</h3>
              <p className="text-sm md:text-base leading-relaxed" style={{ color: '#5a4a3a' }}>
                {t.brideBio}
              </p>
            </div>
            <div className="w-32 h-44 md:w-40 md:h-52 rounded-t-full overflow-hidden border-3 flex-shrink-0 shadow-lg"
              style={{ borderColor: '#d4af37' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.bride.image} alt={data.bride.name} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="#venue" className="btn-gold">View Location</a>
        </div>
      </div>
    </section>
  );
}
