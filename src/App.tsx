/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { EtiquetteSection } from './components/EtiquetteSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LineSequenceSection } from './components/LineSequenceSection';
import { PreparationSection } from './components/PreparationSection';
import { PressureTimingSection } from './components/PressureTimingSection';
import { SafetySection } from './components/SafetySection';
import { VideoSection } from './components/VideoSection';
import { NAV_ITEMS, SITE_TEXT } from './data/content';
import type { Lang } from './types';

export default function App() {
  const [lang, setLang] = useState<Lang>('th');
  const [activeSection, setActiveSection] = useState<string>('home');

  // Keep HTML lang and document title synchronized without altering scroll position
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'th'
        ? `${SITE_TEXT.title.th} | ${SITE_TEXT.title.en}`
        : `${SITE_TEXT.title.en} | ${SITE_TEXT.title.th}`;
  }, [lang]);

  // Track visible section cleanly for subtle header link highlight
  useEffect(() => {
    const ids = ['home', ...NAV_ITEMS.map((item) => item.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E2E42]">
      <Header
        lang={lang}
        activeSection={activeSection}
        onChangeLang={setLang}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        <Hero lang={lang} onStartLearning={() => handleNavigate('etiquette')} />
        <EtiquetteSection lang={lang} />
        <SafetySection lang={lang} />
        <PreparationSection lang={lang} />
        <PressureTimingSection lang={lang} />
        <LineSequenceSection lang={lang} />
        <VideoSection lang={lang} />
      </main>

      <Footer lang={lang} onBackToTop={() => handleNavigate('home')} />
    </div>
  );
}
