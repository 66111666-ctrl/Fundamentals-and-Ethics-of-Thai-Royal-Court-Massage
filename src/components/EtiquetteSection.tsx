import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import {
  ETIQUETTE_CARDS,
  ETIQUETTE_PORTRAIT,
  ETIQUETTE_UI,
  SECTION_HEADERS,
} from '../data/content';
import type { Lang } from '../types';
import { SafeImage } from './SafeImage';
import { SectionHeader } from './SectionHeader';

interface EtiquetteSectionProps {
  lang: Lang;
}

export function EtiquetteSection({ lang }: EtiquetteSectionProps) {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const header = SECTION_HEADERS.etiquette;

  const toggleCard = (id: number) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section id="etiquette" className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={header.number}
          title={header.title[lang]}
          subtitle={header.subtitle[lang]}
          lang={lang}
        />

        {/* Two-column editorial layout: Portrait archival frame + 6 flip cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Portrait Frame of Ajarn Narongsak Boonratanahiran */}
          <figure className="lg:col-span-4 bg-[#EEF3F7] border border-[#172A45]/12 p-5 sm:p-6 lg:sticky lg:top-24">
            <div className="bg-white border border-[#B8913D]/55 p-3">
              <SafeImage
                src={ETIQUETTE_PORTRAIT.src}
                alt={ETIQUETTE_PORTRAIT.caption[lang]}
                containerClassName="aspect-[3/4] max-w-[260px] mx-auto bg-white"
                fit="contain"
              />
            </div>
            <figcaption className="mt-4 text-center">
              <p className="font-display text-lg font-semibold text-[#172A45] leading-snug">
                {ETIQUETTE_PORTRAIT.name[lang]}
              </p>
              <p className="text-xs text-[#4A5C72] mt-1">{ETIQUETTE_PORTRAIT.caption[lang]}</p>
              <div className="h-px w-16 bg-[#B8913D]/60 mx-auto my-3.5" aria-hidden="true" />
              <p className="text-sm text-[#1E2E42] leading-relaxed text-left">
                {ETIQUETTE_PORTRAIT.intro[lang]}
              </p>
            </figcaption>
          </figure>

          {/* 6 Interactive Flip Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ETIQUETTE_CARDS.map((card) => {
              const isFlipped = flippedIds.includes(card.id);
              return (
                <div key={card.id} className="flip-scene h-[270px] sm:h-[285px]">
                  <button
                    type="button"
                    onClick={() => toggleCard(card.id)}
                    aria-pressed={isFlipped}
                    aria-label={`${ETIQUETTE_UI.principleLabel[lang]} ${card.number}: ${card.shortTitle[lang]}`}
                    className="w-full h-full text-left cursor-pointer group rounded-sm focus-visible:outline-2 focus-visible:outline-[#B8913D] focus-visible:outline-offset-2"
                  >
                    <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
                      {/* Front Face */}
                      <div className="flip-face bg-[#EEF3F7]/75 border border-[#172A45]/15 group-hover:border-[#B8913D] transition-colors p-6 sm:p-7 flex flex-col justify-between rounded-sm">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-display text-sm font-semibold text-[#8C6B23] tabular-nums">
                            {ETIQUETTE_UI.principleLabel[lang]} {card.number}
                          </span>
                          <span className="h-px flex-1 bg-[#B8913D]/35" aria-hidden="true" />
                          <span className="font-display text-2xl font-semibold text-[#172A45]/25 tabular-nums leading-none">
                            0{card.number}
                          </span>
                        </div>

                        <div className="my-auto py-4">
                          <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold text-[#172A45] leading-snug text-balance">
                            {card.summary[lang]}
                          </h3>
                        </div>

                        <div className="flex items-center justify-between text-xs font-medium text-[#172A45]/75 pt-3 border-t border-[#172A45]/10">
                          <span>{ETIQUETTE_UI.flipToDetail[lang]}</span>
                          <RotateCw
                            className="w-4 h-4 text-[#B8913D] transition-transform duration-300 group-hover:rotate-45"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      {/* Back Face */}
                      <div className="flip-face flip-face-back bg-[#172A45] border border-[#B8913D]/70 text-white p-6 flex flex-col justify-between rounded-sm">
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-3">
                            <span className="font-display text-sm font-semibold text-[#E5CA8B] tabular-nums">
                              {ETIQUETTE_UI.principleLabel[lang]} {card.number}
                            </span>
                            <span className="h-px flex-1 bg-[#B8913D]/40" aria-hidden="true" />
                          </div>
                          <p className="text-[0.95rem] text-slate-100 leading-relaxed">
                            {card.detail[lang]}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-xs font-medium text-[#E5CA8B] pt-3 border-t border-[#B8913D]/30">
                          <span>{ETIQUETTE_UI.flipToFront[lang]}</span>
                          <RotateCw className="w-4 h-4" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
