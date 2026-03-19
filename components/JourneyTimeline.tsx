export default function JourneyTimeline({ data, t }: { data: any; t: any }) {
  return (
    <section className="section-parchment w-full">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center font-bold italic mb-1">
          {t.title}
        </h2>
        <div className="gold-divider mb-10" />

        {/* Vertical timeline */}
        <div className="relative pl-8 md:pl-0">
          {/* Vertical connecting line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, transparent, #d4af37 5%, #d4af37 95%, transparent)' }} />

          <div className="flex flex-col gap-12">
            {data.map((item: any, idx: number) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Dot on the timeline */}
                <div className="absolute left-4 md:left-1/2 top-2 md:top-1/2 w-4 h-4 rounded-full -translate-x-1/2 md:-translate-y-1/2 z-10"
                  style={{
                    background: 'linear-gradient(135deg, #f3e5ab, #d4af37)',
                    border: '3px solid #f0e6c8',
                    boxShadow: '0 0 10px rgba(212,175,55,0.4)',
                  }} />

                {/* Content side */}
                <div className={`flex-1 ${idx % 2 !== 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <h3 className="text-lg md:text-xl font-bold italic mb-1" style={{ color: '#3a2a1a' }}>
                    {t.events[idx]}
                  </h3>
                  <span className="text-sm font-medium px-3 py-0.5 rounded-full inline-block mb-2"
                    style={{ background: 'rgba(212,175,55,0.15)', color: '#5a4a3a' }}>
                    {item.date}
                  </span>
                </div>

                {/* Image side */}
                <div className="flex-1 flex justify-center">
                  <div className="w-36 h-28 md:w-48 md:h-36 rounded-xl overflow-hidden border-2 shadow-lg"
                    style={{ borderColor: '#d4af37' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={t.events[idx]} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
