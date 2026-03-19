export default function Livestream({ data, t }: { data: any; t: any }) {
  return (
    <section className="section-parchment w-full text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold italic mb-1">{t.title}</h2>
        <div className="gold-divider mb-6" />

        <div className="relative w-full rounded-xl overflow-hidden border-2 shadow-lg mb-6"
          style={{ paddingBottom: '56.25%', borderColor: '#d4af37' }}>
          <iframe
            src={data.url}
            title="Live Stream"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          />
        </div>

        <a href={data.url} target="_blank" rel="noopener noreferrer" className="btn-gold">
          {t.cta}
        </a>
      </div>
    </section>
  );
}
