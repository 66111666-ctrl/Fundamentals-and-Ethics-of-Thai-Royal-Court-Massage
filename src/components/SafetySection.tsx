import { useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Baby,
  Ban,
  Bone,
  Flame,
  Hand,
  HeartPulse,
  Move,
  ShieldAlert,
  Thermometer,
  UserRound,
  Utensils,
  Wrench,
} from 'lucide-react';
import {
  CONTRAINDICATIONS,
  PRECAUTIONS,
  SAFETY_UI,
  SECTION_HEADERS,
} from '../data/content';
import type { Lang, SafetyIconKey } from '../types';
import { SectionHeader } from './SectionHeader';

interface SafetySectionProps {
  lang: Lang;
}

function SafetyGlyph({ name, className }: { name: SafetyIconKey; className?: string }) {
  const props = { className: className ?? 'w-5 h-5', 'aria-hidden': true as const };
  switch (name) {
    case 'thermometer':
      return <Thermometer {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'hand':
      return <Hand {...props} />;
    case 'shield-alert':
      return <ShieldAlert {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'bone':
      return <Bone {...props} />;
    case 'heart-pulse':
      return <HeartPulse {...props} />;
    case 'alert-circle':
      return <AlertCircle {...props} />;
    case 'baby':
      return <Baby {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'move':
      return <Move {...props} />;
    case 'user-round':
      return <UserRound {...props} />;
    case 'utensils':
      return <Utensils {...props} />;
    case 'alert-triangle':
      return <AlertTriangle {...props} />;
  }
}

export function SafetySection({ lang }: SafetySectionProps) {
  const [activeTab, setActiveTab] = useState<'contraindications' | 'precautions'>(
    'contraindications',
  );
  const header = SECTION_HEADERS.safety;
  const items = activeTab === 'contraindications' ? CONTRAINDICATIONS : PRECAUTIONS;
  const isContra = activeTab === 'contraindications';

  return (
    <section id="safety" className="bg-[#EEF3F7] py-16 sm:py-20 lg:py-24 scroll-mt-16 border-y border-[#172A45]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={header.number}
          title={header.title[lang]}
          subtitle={header.subtitle[lang]}
          lang={lang}
        />

        {/* Accessible 2-Tab Control */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label={header.title[lang]}
            className="inline-flex w-full max-w-xl bg-white border border-[#172A45]/15 rounded-md p-1 gap-1 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              id="tab-contraindications"
              aria-selected={isContra}
              aria-controls="panel-safety"
              onClick={() => setActiveTab('contraindications')}
              className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm sm:text-base font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                isContra
                  ? 'bg-[#8B2E2E] text-white'
                  : 'text-[#1E2E42] hover:bg-[#EEF3F7]'
              }`}
            >
              <Ban className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{SAFETY_UI.contraindicationsShort[lang]}</span>
              <span
                className={`text-xs tabular-nums ${
                  isContra ? 'text-white/85' : 'text-[#4A5C72]'
                }`}
              >
                ({CONTRAINDICATIONS.length})
              </span>
            </button>
            <button
              type="button"
              role="tab"
              id="tab-precautions"
              aria-selected={!isContra}
              aria-controls="panel-safety"
              onClick={() => setActiveTab('precautions')}
              className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm sm:text-base font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                !isContra
                  ? 'bg-[#8A5A1A] text-white'
                  : 'text-[#1E2E42] hover:bg-[#EEF3F7]'
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{SAFETY_UI.precautionsShort[lang]}</span>
              <span
                className={`text-xs tabular-nums ${
                  !isContra ? 'text-white/85' : 'text-[#4A5C72]'
                }`}
              >
                ({PRECAUTIONS.length})
              </span>
            </button>
          </div>
        </div>

        {/* Active Tab Panel */}
        <div
          id="panel-safety"
          role="tabpanel"
          aria-labelledby={isContra ? 'tab-contraindications' : 'tab-precautions'}
          key={activeTab}
          className="animate-gentle-fade"
        >
          <div className="text-center mb-8">
            <h3
              className={`font-display text-xl sm:text-2xl font-semibold ${
                isContra ? 'text-[#8B2E2E]' : 'text-[#8A5A1A]'
              }`}
            >
              {isContra
                ? SAFETY_UI.contraindicationsTab[lang]
                : SAFETY_UI.precautionsTab[lang]}
            </h3>
            <p className="text-sm sm:text-base text-[#4A5C72] mt-1">
              {isContra
                ? SAFETY_UI.contraindicationsIntro[lang]
                : SAFETY_UI.precautionsIntro[lang]}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 ${
              isContra ? 'sm:grid-cols-2 lg:grid-cols-2' : 'sm:grid-cols-2 max-w-4xl mx-auto'
            }`}
          >
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white border border-[#172A45]/12 p-5 flex items-start gap-4 rounded-sm transition-colors hover:border-[#B8913D]/60"
              >
                <div
                  className={`w-11 h-11 shrink-0 rounded-sm flex items-center justify-center border ${
                    isContra
                      ? 'bg-[#8B2E2E]/8 border-[#8B2E2E]/25 text-[#8B2E2E]'
                      : 'bg-[#8A5A1A]/8 border-[#8A5A1A]/25 text-[#8A5A1A]'
                  }`}
                >
                  <SafetyGlyph name={item.icon} className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-semibold text-[#8C6B23] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h4 className="font-semibold text-[#172A45] text-base leading-snug">
                      {item.title[lang]}
                    </h4>
                  </div>
                  {item.note && (
                    <p className="text-sm text-[#4A5C72] mt-1 leading-relaxed">
                      {item.note[lang]}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
