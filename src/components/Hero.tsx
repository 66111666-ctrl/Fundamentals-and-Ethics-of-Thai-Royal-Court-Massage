import { ArrowDown } from 'lucide-react';
import { ETIQUETTE_PORTRAIT, SITE_TEXT } from '../data/content';
import type { Lang } from '../types';
import { RoyalDivider } from './RoyalDivider';
import { SafeImage } from './SafeImage';

interface HeroProps {
  lang: Lang;
  onStartLearning: () => void;
}

export function Hero({ lang, onStartLearning }: HeroProps) {
  return (
    <section
      id="home"
      className="relative bg-[#172A45] text-white royal-lattice-bg overflow-hidden border-b border-[#B8913D]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Bilingual Title & Primary CTA */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="text-sm font-medium text-[#E5CA8B] tracking-wide mb-4">
              {SITE_TEXT.heroKicker[lang]}
            </p>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.45rem] font-semibold text-white leading-[1.35]">
              {lang === 'th' ? (
                <>
                  <span className="block">ความรู้พื้นฐานและจรรยาบรรณ</span>
                  <span className="block">ผู้นวดตามระเบียบแบบแผนในราชสำนัก</span>
                </>
              ) : (
                SITE_TEXT.title.th
              )}
            </h1>

            <p className="font-display text-xl sm:text-2xl text-[#E5CA8B]/95 mt-4 leading-snug text-balance">
              {SITE_TEXT.title.en}
            </p>

            <RoyalDivider tone="gold" className="my-6 max-w-xs mx-auto lg:mx-0 lg:justify-start" />

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {SITE_TEXT.heroDescription[lang]}
            </p>

            <div className="mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center gap-2.5 min-h-[48px] px-7 py-3 rounded-md bg-[#B8913D] text-[#0F1D32] font-semibold text-base hover:bg-[#C9A85C] active:translate-y-px transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>{SITE_TEXT.startButton[lang]}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Prominent Framed Archival Image Composition */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-[#0F1D32]/90 border border-[#B8913D]/60 p-4 sm:p-5 shadow-lg">
              <div className="border border-[#B8913D]/40 bg-white p-3.5">
                <div className="grid grid-cols-1 gap-3.5">
                  {/* Primary Portrait Frame */}
                  <div className="bg-white border border-[#172A45]/10 p-2">
                    <SafeImage
                      src={ETIQUETTE_PORTRAIT.src}
                      alt={ETIQUETTE_PORTRAIT.caption[lang]}
                      loading="eager"
                      containerClassName="aspect-[3/4] max-h-72 mx-auto bg-white"
                      fit="contain"
                    />
                  </div>

                  {/* Secondary Trio Strip from PDF Figure 5 */}
                  <div className="grid grid-cols-3 gap-1.5">
                    <SafeImage
                      src="/images/fig05-hanuman-1.jpg"
                      alt={lang === 'th' ? 'ท่าหนุมานถวายแหวน 1' : 'Hanuman offering the ring 1'}
                      loading="eager"
                      containerClassName="aspect-[4/3] bg-[#EEF3F7]"
                      fit="cover"
                    />
                    <SafeImage
                      src="/images/fig05-hanuman-2.jpg"
                      alt={lang === 'th' ? 'ท่าหนุมานถวายแหวน 2' : 'Hanuman offering the ring 2'}
                      loading="eager"
                      containerClassName="aspect-[4/3] bg-[#EEF3F7]"
                      fit="cover"
                    />
                    <SafeImage
                      src="/images/fig05-hanuman-3.jpg"
                      alt={lang === 'th' ? 'ท่าหนุมานถวายแหวน 3' : 'Hanuman offering the ring 3'}
                      loading="eager"
                      containerClassName="aspect-[4/3] bg-[#EEF3F7]"
                      fit="cover"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3.5 text-center space-y-0.5">
                <p className="text-sm font-medium text-[#E5CA8B]">
                  {SITE_TEXT.heroPortraitLabel[lang]}
                </p>
                <p className="text-xs text-slate-300">
                  {SITE_TEXT.heroSecondaryImageLabel[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width quiet summary strip below the hero split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#B8913D]/30 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          {SITE_TEXT.heroSummaryItems.map((item, idx) => (
            <div key={idx} className="sm:px-4 first:sm:pl-0 last:sm:pr-0">
              <p className="font-display text-lg font-semibold text-[#E5CA8B] tabular-nums">
                {item.label[lang]}
              </p>
              <p className="text-sm text-slate-300 mt-0.5">{item.sub[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
