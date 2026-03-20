export default function Parents({ data, t }: { data: any; t: any }) {
  return (
    <section className="section-parchment w-full">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center font-bold italic mb-1">{t.title}</h2>
        <div className="gold-divider mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Groom Parents */}
          <div className="text-center">
            <h3 className="text-xl font-bold italic mb-6" style={{ color: '#5a4a3a' }}>
              {t.groomsParentsLabel}
            </h3>
            <div className="flex justify-center gap-6">
              {data.groomParents.map((parent: any, i: number) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 shadow-lg mb-3"
                    style={{ borderColor: '#d4af37' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={parent.image} alt={parent.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="font-medium" style={{ color: '#3a2a1a' }}>
                    {t.groomParentsNames && t.groomParentsNames[i] ? t.groomParentsNames[i] : parent.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bride Parents */}
          <div className="text-center">
            <h3 className="text-xl font-bold italic mb-6" style={{ color: '#5a4a3a' }}>
              {t.bridesParentsLabel}
            </h3>
            <div className="flex justify-center gap-6">
              {data.brideParents.map((parent: any, i: number) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 shadow-lg mb-3"
                    style={{ borderColor: '#d4af37' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={parent.image} alt={parent.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="font-medium" style={{ color: '#3a2a1a' }}>
                    {t.brideParentsNames && t.brideParentsNames[i] ? t.brideParentsNames[i] : parent.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
