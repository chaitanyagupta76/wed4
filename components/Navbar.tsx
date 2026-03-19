"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function NavbarInner() {
  const [menuOpen, setMenuOpen] = useState(false);
  const searchParams = useSearchParams();
  const lang = searchParams.get("lang") || "en";

  const links = [
    { href: "#hero", label: "Home" },
    { href: "#couple", label: "Couple" },
    { href: "#venue", label: "Venue" },
    { href: "#journey", label: "Journey" },
    { href: "#gallery", label: "Gallery" },
    { href: "#livestream", label: "Live" },
    { href: "#parents", label: "Blessings" },
  ];

  return (
    <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
      <a href="#hero" className="no-underline">
        <span className="text-xl md:text-2xl font-bold italic"
          style={{ color: '#d4af37', textShadow: '0 0 10px rgba(212,175,55,0.2)' }}>
          V &amp; A
        </span>
      </a>

      <button onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden flex flex-col gap-1.5 p-1" aria-label="Toggle menu">
        <span className="w-6 h-0.5 rounded" style={{ background: '#d4af37' }} />
        <span className="w-6 h-0.5 rounded" style={{ background: '#d4af37' }} />
        <span className="w-6 h-0.5 rounded" style={{ background: '#d4af37' }} />
      </button>

      <div className="hidden md:flex items-center gap-1">
        {links.map((link) => (
          <a key={link.href} href={link.href}
            className="px-3 py-1.5 text-sm font-medium tracking-wide rounded-md transition-all duration-200 no-underline hover:bg-[rgba(212,175,55,0.15)]"
            style={{ color: '#f3e5ab' }}>
            {link.label}
          </a>
        ))}
        <div className="ml-3 flex gap-1 pl-3" style={{ borderLeft: '1px solid rgba(212,175,55,0.3)' }}>
          <a href="?lang=en" className="px-2 py-1 rounded text-xs font-medium no-underline"
            style={{
              background: lang === 'en' ? 'linear-gradient(to bottom, #f3e5ab, #d4af37)' : 'transparent',
              color: lang === 'en' ? '#091321' : '#f3e5ab',
              border: lang !== 'en' ? '1px solid rgba(212,175,55,0.3)' : 'none',
            }}>EN</a>
          <a href="?lang=te" className="px-2 py-1 rounded text-xs font-medium no-underline"
            style={{
              background: lang === 'te' ? 'linear-gradient(to bottom, #f3e5ab, #d4af37)' : 'transparent',
              color: lang === 'te' ? '#091321' : '#f3e5ab',
              border: lang !== 'te' ? '1px solid rgba(212,175,55,0.3)' : 'none',
            }}>తె</a>
        </div>
      </div>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 md:hidden flex flex-col items-center gap-2 py-4"
          style={{ background: 'rgba(9,19,33,0.98)', borderTop: '1px solid rgba(212,175,55,0.2)' }}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              className="px-4 py-2 text-sm font-medium no-underline" style={{ color: '#f3e5ab' }}>
              {link.label}
            </a>
          ))}
          <div className="flex gap-2 mt-2 pt-2" style={{ borderTop: '1px solid rgba(212,175,55,0.2)' }}>
            <a href="?lang=en" className="px-3 py-1 rounded text-xs font-medium no-underline"
              style={{
                background: lang === 'en' ? 'linear-gradient(to bottom, #f3e5ab, #d4af37)' : 'transparent',
                color: lang === 'en' ? '#091321' : '#f3e5ab',
                border: lang !== 'en' ? '1px solid rgba(212,175,55,0.3)' : 'none',
              }}>English</a>
            <a href="?lang=te" className="px-3 py-1 rounded text-xs font-medium no-underline"
              style={{
                background: lang === 'te' ? 'linear-gradient(to bottom, #f3e5ab, #d4af37)' : 'transparent',
                color: lang === 'te' ? '#091321' : '#f3e5ab',
                border: lang !== 'te' ? '1px solid rgba(212,175,55,0.3)' : 'none',
              }}>తెలుగు</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-[100] w-full relative" style={{
      background: 'linear-gradient(180deg, rgba(9,19,33,0.97) 0%, rgba(13,27,42,0.95) 100%)',
      borderBottom: '2px solid rgba(212,175,55,0.5)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
    }}>
      <Suspense fallback={
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          <span className="text-xl font-bold italic" style={{ color: '#d4af37' }}>V &amp; A</span>
        </div>
      }>
        <NavbarInner />
      </Suspense>
    </nav>
  );
}
