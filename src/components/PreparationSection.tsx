import { useState } from 'react';
import {
  PREPARATION_POSES,
  PREPARATION_UI,
  SECTION_HEADERS,
} from '../data/content';
import type { Lang, PoseCategory } from '../types';
import { formatFigureLabel } from '../utils/navigation';
import { SafeImage } from './SafeImage';
import { SectionHeader } from './SectionHeader';

interface PreparationSectionProps {
  lang: Lang;
}

export function PreparationSection({ lang }: PreparationSectionProps) {
  const [category, setCategory] = useState<PoseCategory>('therapist');
  const posesForCategory = PREPARATION_POSES.filter((p) => p.category === category);
  const [selectedPoseId, setSelectedPoseId] = useState<string>(posesForCategory[0].id);

  const selectedPose =
    posesForCategory.find((p) => p.id === selectedPoseId) ?? posesForCategory[0];
  const header = SECTION_HEADERS.preparation;

  const handleCategoryChange = (next: PoseCategory) => {
    setCategory(next);
    const firstPose = PREPARATION_POSES.find((p) => p.category === next);
    if (firstPose) {
      setSelectedPoseId(firstPose.id);
    }
  };

  return (
    <section id="preparation" className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={header.number}
          title={header.title[lang]}
          subtitle={header.subtitle[lang]}
          lang={lang}
        />

        {/* Core Positioning Principle Banner */}
        <div className="mb-10 bg-[#EEF3F7] border border-[#172A45]/12 p-6 sm:p-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5">
              <p className="text-xs font-semibold text-[#8C6B23] tracking-wide mb-1.5">
                {PREPARATION_UI.principleHeading[lang]}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#172A45] leading-snug text-balance">
                {PREPARATION_UI.principleText[lang]}
              </h3>
            </div>
            <ul className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#1E2E42]">
              {PREPARATION_UI.principleBullets[lang].map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <span
                    className="mt-2 w-1.5 h-1.5 shrink-0 rotate-45 bg-[#B8913D]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Category Switcher: Therapist / Receiver */}
        <div className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label={header.title[lang]}
            className="inline-flex bg-[#EEF3F7] border border-[#172A45]/15 rounded-md p-1 gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === 'therapist'}
              onClick={() => handleCategoryChange('therapist')}
              className={`min-h-[42px] px-5 py-2 text-sm sm:text-base font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                category === 'therapist'
                  ? 'bg-[#172A45] text-white'
                  : 'text-[#1E2E42] hover:bg-white/70'
              }`}
            >
              {PREPARATION_UI.therapistTab[lang]}{' '}
              <span className="text-xs opacity-80 tabular-nums">(5)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={category === 'receiver'}
              onClick={() => handleCategoryChange('receiver')}
              className={`min-h-[42px] px-5 py-2 text-sm sm:text-base font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                category === 'receiver'
                  ? 'bg-[#172A45] text-white'
                  : 'text-[#1E2E42] hover:bg-white/70'
              }`}
            >
              {PREPARATION_UI.receiverTab[lang]}{' '}
              <span className="text-xs opacity-80 tabular-nums">(4)</span>
            </button>
          </div>
        </div>

        {/* Interactive Gallery Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Selector List (Sidebar on Desktop, Horizontal Scroll on Mobile) */}
          <div
            className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0"
            role="listbox"
            aria-label={
              category === 'therapist'
                ? PREPARATION_UI.therapistTab[lang]
                : PREPARATION_UI.receiverTab[lang]
            }
          >
            {posesForCategory.map((pose) => {
              const isSelected = pose.id === selectedPose.id;
              return (
                <button
                  key={pose.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedPoseId(pose.id)}
                  className={`shrink-0 lg:shrink flex items-center gap-3.5 text-left p-2.5 sm:p-3 border rounded-sm transition-all cursor-pointer min-w-[200px] lg:min-w-0 ${
                    isSelected
                      ? 'bg-[#172A45] text-white border-[#172A45] shadow-sm'
                      : 'bg-white text-[#1E2E42] border-[#172A45]/15 hover:border-[#B8913D] hover:bg-[#EEF3F7]/60'
                  }`}
                >
                  <SafeImage
                    src={pose.images[0].src}
                    alt=""
                    containerClassName="w-16 h-12 shrink-0 bg-[#EEF3F7] border border-black/5"
                    fit="cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs font-medium tabular-nums ${
                        isSelected ? 'text-[#E5CA8B]' : 'text-[#8C6B23]'
                      }`}
                    >
                      {formatFigureLabel(pose.figureNumber, lang)}
                    </p>
                    <p className="font-semibold text-sm sm:text-[0.95rem] leading-snug truncate">
                      {pose.name[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focal Gallery Viewer */}
          <figure
            key={selectedPose.id}
            className="lg:col-span-8 bg-[#EEF3F7] border border-[#172A45]/15 p-4 sm:p-6 animate-gentle-fade"
          >
            <div className="bg-white border border-[#B8913D]/50 p-3 sm:p-4">
              {selectedPose.images.length === 1 ? (
                <SafeImage
                  src={selectedPose.images[0].src}
                  alt={selectedPose.images[0].alt[lang]}
                  containerClassName="aspect-[16/10] bg-white"
                  fit="contain"
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedPose.images.map((img, i) => (
                    <div key={img.src} className="flex flex-col">
                      <SafeImage
                        src={img.src}
                        alt={img.alt[lang]}
                        containerClassName="aspect-[4/5] sm:aspect-[3/4] bg-[#EEF3F7]/60 border border-[#172A45]/10"
                        fit="contain"
                      />
                      {img.subLabel && (
                        <p className="mt-2 text-center text-xs font-semibold text-[#172A45] tabular-nums">
                          {img.subLabel[lang]}
                        </p>
                      )}
                      {!img.subLabel && (
                        <p className="mt-2 text-center text-xs text-[#4A5C72] tabular-nums">
                          {i + 1}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 px-1">
              <div>
                <span className="text-xs font-semibold text-[#8C6B23] mr-2 tabular-nums">
                  {formatFigureLabel(selectedPose.figureNumber, lang)}
                </span>
                <span className="font-display text-xl font-semibold text-[#172A45]">
                  {selectedPose.name[lang]}
                </span>
              </div>
              <p className="text-sm text-[#4A5C72]">{selectedPose.caption[lang]}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
