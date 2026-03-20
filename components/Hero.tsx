"use client";
import { useEffect, useState } from "react";

function getCountdown(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export default function Hero({ data, t }: { data: any; t: any }) {
  const [mounted, setMounted] = useState(false);
  const [cd, setCd] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    setMounted(true);
    const update = () => setCd(getCountdown(data.weddingDate));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [data.weddingDate]);

  return (
    <section className="relative w-full overflow-hidden" style={{ paddingBottom: '30px' }}>
      {/* ===== FULL BACKGROUND ===== */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/bg.png" alt="" className="absolute inset-0 w-full h-full object-cover z-0" />

      {/* ===== DECORATIVE FRAME ===== */}

      {/* Flower LEFT - large, overlapping top-left as a canopy arm */}
      <div className="absolute top-0 left-0 z-30 pointer-events-none"
        style={{
          width: 'clamp(300px, 70vw, 580px)',
          animation: 'sway 5s ease-in-out infinite',
          transformOrigin: 'top left',
        }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/flower-left.png" alt="" className="w-full h-auto" />
      </div>

      {/* Flower RIGHT - large, overlapping top-right as a canopy arm */}
      <div className="absolute top-0 right-0 z-30 pointer-events-none"
        style={{
          width: 'clamp(300px, 70vw, 580px)',
          animation: 'sway 5s ease-in-out infinite reverse',
          transformOrigin: 'top right',
        }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/flower-rigth.png" alt="" className="w-full h-auto" />
      </div>

      {/* SHIVA - hanging from center of the floral canopy */}
      <div className="absolute z-40 pointer-events-none"
        style={{
          top: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'clamp(260px, 50vw, 420px)',
          animation: 'glow 3s ease-in-out infinite',
        }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/shiva-header.png" alt="Divine Blessings" className="w-full h-auto drop-shadow-xl" />
      </div>

      {/* BALLOON - upper left, below the flower canopy */}
      <div className="absolute z-20 pointer-events-none"
        style={{
          top: 'clamp(140px, 20vw, 280px)',
          left: 'clamp(8px, 5vw, 60px)',
          width: 'clamp(200px, 40vw, 340px)',
          animation: 'floatBalloon 5s ease-in-out infinite',
        }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/ballon.png" alt="" className="w-full h-auto drop-shadow-xl" />
      </div>

      {/* TREE - right edge, tall, partially visible */}
      <div className="absolute z-10 pointer-events-none"
        style={{
          top: 'clamp(120px, 15vw, 200px)',
          right: '0',
          width: 'clamp(140px, 25vw, 220px)',
          animation: 'sway 7s ease-in-out infinite',
          transformOrigin: 'bottom right',
        }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/tree.png" alt="" className="w-full h-auto" />
      </div>


      {/* ===== MAIN CONTENT ===== */}
      <div className="relative z-30 flex flex-col items-center w-full"
        style={{ paddingTop: 'clamp(180px, 20vw, 260px)' }}>

        {/* Couple photos row */}
        <div className="flex items-end justify-center w-full max-w-4xl px-4 gap-2 md:gap-8 relative z-30">
          {/* Groom */}
          <div className="flex-1 flex justify-end">
            <div className="transition-transform hover:scale-105"
              style={{
                width: 'clamp(140px, 25vw, 260px)',
                height: 'clamp(200px, 35vw, 380px)',
              }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.groomImageTransparent} alt="Groom" className="w-full h-full object-contain object-bottom drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]" />
            </div>
          </div>

          {/* Bride */}
          <div className="flex-1 flex justify-start">
            <div className="transition-transform hover:scale-105"
              style={{
                width: 'clamp(140px, 25vw, 260px)',
                height: 'clamp(200px, 35vw, 380px)',
              }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.brideImageTransparent} alt="Bride" className="w-full h-full object-contain object-bottom drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]" />
            </div>
          </div>
        </div>

        {/* SAILING HOUSE - moves left and right within viewport */}
        <div className="w-full relative z-20 pointer-events-none mix-blend-screen mt-[-20px] md:mt-[-40px]"
          style={{ height: 'clamp(120px, 18vw, 260px)' }}>
          <div className="absolute top-0 left-0"
            style={{
              width: 'clamp(160px, 28vw, 380px)',
              animation: 'sailBounce 20s ease-in-out infinite'
            }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/sailing_house.png" alt="Sailing House" className="w-full h-auto drop-shadow-xl" />
          </div>
        </div>

        {/* Names */}
        <h1 className="text-center mt-4 md:mt-8 mb-1"
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
            fontWeight: 700,
            fontStyle: 'italic',
            color: '#f3e5ab',
            textShadow: '0 2px 20px rgba(212,175,55,0.5), 0 0 60px rgba(212,175,55,0.15)',
            lineHeight: 1.2
          }}>
          {t.groomName} <span style={{ fontSize: '0.7em' }}>&amp;</span> {t.brideName}
        </h1>

        <p className="text-center mb-5"
          style={{
            color: '#f3e5ab',
            fontSize: 'clamp(0.85rem, 2vw, 1.25rem)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            textShadow: '0 1px 10px rgba(0,0,0,0.5)',
          }}>
          {t.title}
        </p>

        {/* Countdown */}
        <div className="flex gap-2 md:gap-4 mb-5">
          {[
            { val: mounted ? cd.days : null, label: "Days" },
            { val: mounted ? cd.hours : null, label: "Hours" },
            { val: mounted ? cd.mins : null, label: "Mins" },
            { val: mounted ? cd.secs : null, label: "Secs" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center rounded-lg"
              style={{
                background: 'rgba(240,230,200,0.88)',
                border: '2px solid #d4af37',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                padding: 'clamp(6px, 1.5vw, 14px) clamp(10px, 2vw, 20px)',
                minWidth: 'clamp(48px, 10vw, 75px)',
              }}>
              <span className="font-bold" style={{ color: '#3a2a1a', fontSize: 'clamp(1.2rem, 4vw, 2.5rem)' }}>
                {item.val !== null ? String(item.val).padStart(2, "0") : "--"}
              </span>
              <span className="uppercase tracking-widest" style={{ color: '#7a6a5a', fontSize: 'clamp(7px, 1.2vw, 12px)' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <button className="btn-gold mb-12">
          {t.cta}
        </button>
      </div>
    </section>
  );
}
