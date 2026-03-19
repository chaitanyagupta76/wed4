export default function Gallery({ data, t }: { data: string[]; t: any }) {
  return (
    <section className="section-parchment w-full">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center font-bold italic mb-1">
          {t.title}
        </h2>
        <div className="gold-divider" />
        <p className="text-center text-sm md:text-base mb-8 italic" style={{ color: '#5a4a3a' }}>
          A glimpse into our beautiful moments together. We invite you to view our photo gallery.
        </p>

        <div className="grid grid-cols-2 gap-3 md:gap-5">
          {data.map((src, i) => (
            <div key={i} className="rounded-xl overflow-hidden border-2 shadow-lg group"
              style={{ borderColor: '#d4af37' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                className="w-full h-36 md:h-52 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
