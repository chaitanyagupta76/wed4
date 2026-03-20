export default function JourneyTimeline({ data, t }: { data: any; t: any }) {
  return (
    <section className="section-parchment w-full">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center font-bold italic mb-1">
          {t.title}
        </h2>
        <div className="gold-divider mb-10" />

        {/* Vertical timeline */}
        <div className="relative pl-12 md:pl-0">
          {/* Vertical connecting line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, transparent, #d4af37 5%, #d4af37 95%, transparent)' }} />

          <div className="flex flex-col gap-12 md:gap-16">
            {data.map((item: any, idx: number) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''} w-full`}>
                {/* Dot on the timeline */}
                <div className="absolute -left-6 md:left-1/2 top-1.5 md:top-1/2 w-4 h-4 rounded-full -translate-x-1/2 md:-translate-y-1/2 z-10"
                  style={{
                    background: 'linear-gradient(135deg, #f3e5ab, #d4af37)',
                    border: '3px solid #f0e6c8',
                    boxShadow: '0 0 10px rgba(212,175,55,0.4)',
                  }} />

                {/* Content side */}
                <div className={`flex-1 w-full ${idx % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <h3 className="text-xl md:text-2xl font-bold italic mb-1" style={{ color: '#3a2a1a' }}>
                    {t.events[idx]}
                  </h3>
                  <span className="text-sm font-medium px-4 py-1 rounded-full inline-block mb-3"
                    style={{ background: 'rgba(212,175,55,0.15)', color: '#5a4a3a' }}>
                    {item.date}
                  </span>
                </div>

                {/* Image side */}
                <div className={`flex-1 w-full flex justify-start ${idx % 2 !== 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                  <div className="w-56 h-36 md:w-64 md:h-44 rounded-xl overflow-hidden border-4 shadow-xl"
                    style={{ borderColor: '#d4af37', boxShadow: '0 8px 24px rgba(212,175,55,0.2)' }}>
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
