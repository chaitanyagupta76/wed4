"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { getLang } from "../lib/i18n";
import { getTranslations } from "../lib/getTranslations";
import { getContent } from "../lib/getContent";
import { getConfig } from "../lib/getConfig";

import Hero from "../components/Hero";
import Couple from "../components/Couple";
import Venue from "../components/Venue";
import JourneyTimeline from "../components/JourneyTimeline";
import Gallery from "../components/Gallery";
import Livestream from "../components/Livestream";
import Parents from "../components/Parents";

function HomeContent() {
  const searchParams = useSearchParams();
  const params = { lang: searchParams.get('lang') || undefined };
  const lang = getLang(params);
  const t = getTranslations(lang);
  const content = getContent();
  const config = getConfig();

  return (
    <div className="flex flex-col w-full">
      <div id="hero" className="scroll-mt-12">
        {config.sections.hero && <Hero data={content.hero} t={t.hero} />}
      </div>
      <div id="couple" className="scroll-mt-12">
        {config.sections.couple && <Couple data={content.couple} t={t.couple} />}
      </div>
      <div id="venue" className="scroll-mt-12">
        {config.sections.venue && <Venue data={content.venue} t={t.venue} />}
      </div>
      <div id="journey" className="scroll-mt-12">
        {config.sections.journey && <JourneyTimeline data={content.journey} t={t.journey} />}
      </div>
      <div id="gallery" className="scroll-mt-12">
        {config.sections.gallery && <Gallery data={content.gallery} t={t.gallery} />}
      </div>
      <div id="livestream" className="scroll-mt-12">
        {config.sections.livestream && <Livestream data={content.livestream} t={t.livestream} />}
      </div>
      <div id="parents" className="scroll-mt-12">
        {config.sections.parents && <Parents data={content.parents} t={t.parents} />}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="flex flex-col w-full items-center justify-center min-h-screen">Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
