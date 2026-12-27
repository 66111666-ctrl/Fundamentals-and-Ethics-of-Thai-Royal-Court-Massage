import { useState } from 'react';
import { Clock, Compass, SlidersHorizontal } from 'lucide-react';
import {
  BREATH_COUNTS,
  PRESSURE_LEVELS,
  PRESSURE_UI,
  RHYTHM_PHASES,
  SECTION_HEADERS,
} from '../data/content';
import type { Lang } from '../types';
import { SectionHeader } from './SectionHeader';

interface PressureTimingSectionProps {
  lang: Lang;
}

export function PressureTimingSection({ lang }: PressureTimingSectionProps) {
  const [activePhaseId, setActivePhaseId] = useState<'ease' | 'emphasize' | 'hold'>('ease');
  const [activePressure, setActivePressure] = useState<'light' | 'medium' | 'heavy'>('medium');
  const header = SECTION_HEADERS.pressure;

  return (
    <section
      id="pressure"
      className="bg-[#EEF3F7] py-16 sm:py-20 lg:py-24 scroll-mt-16 border-y border-[#172A45]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={header.number}
          title={header.title[lang]}
          subtitle={header.subtitle[lang]}
          lang={lang}
        />

        {/* Top Row: Two Core Principles (Posture Angle + Tang Rot Mue) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#172A45] text-white p-6 sm:p-8 border border-[#B8913D]/55 rounded-sm">
            <div className="flex items-center gap-2.5 text-[#E5CA8B] text-sm font-medium mb-3">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{PRESSURE_UI.postureLabel[lang]}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold leading-snug text-balance">
              {PRESSURE_UI.postureHeadline[lang]}
            </h3>
            <p className="text-slate-200 text-sm sm:text-base mt-3 leading-relaxed">
              {PRESSURE_UI.postureDesc[lang]}
            </p>
          </div>

          <div className="bg-white text-[#1E2E42] p-6 sm:p-8 border border-[#172A45]/15 rounded-sm">
            <div className="flex items-center gap-2.5 text-[#8C6B23] text-sm font-medium mb-3">
              <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{PRESSURE_UI.tangRotMueLabel[lang]}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#172A45] leading-snug text-balance">
              {PRESSURE_UI.tangRotMueHeadline[lang]}
            </h3>
            <p className="text-[#4A5C72] text-sm sm:text-base mt-3 leading-relaxed">
              {PRESSURE_UI.tangRotMueDesc[lang]}
            </p>
          </div>
        </div>

        {/* Middle Infographic Row: 3-Phase Rhythm (Ease in → Emphasize → Hold) */}
        <div className="bg-white border border-[#172A45]/15 p-6 sm:p-8 mb-8 rounded-sm">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#172A45]">
              {PRESSURE_UI.rhythmHeading[lang]}
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5C72]">
              {lang === 'th' ? 'หน่วง → เน้น → นิ่ง' : 'Ease in → Emphasize → Hold'}
            </p>
          </div>

          {/* Visual Pressure Curve SVG Infographic */}
          <div className="mb-6 bg-[#EEF3F7]/70 border border-[#172A45]/10 p-4 rounded-sm">
            <svg
              viewBox="0 0 600 120"
              className="w-full h-24 sm:h-28 overflow-visible"
              role="img"
              aria-label={
                lang === 'th'
                  ? 'แผนภาพคลื่นน้ำหนัก หน่วง เน้น นิ่ง'
                  : 'Pressure curve showing ease in, emphasize, and hold'
              }
            >
              {/* Horizontal baseline grid */}
              <line x1="20" y1="100" x2="580" y2="100" stroke="#172A45" strokeOpacity="0.18" strokeWidth="1" />
              <line x1="20" y1="60" x2="580" y2="60" stroke="#172A45" strokeOpacity="0.09" strokeDasharray="4 4" />
              <line x1="20" y1="24" x2="580" y2="24" stroke="#B8913D" strokeOpacity="0.25" strokeDasharray="4 4" />

              {/* Filled curve area */}
              <path
                d="M20,100 C70,96 90,72 150,68 C210,64 250,42 320,28 C370,22 440,22 490,26 C535,34 555,82 580,100 Z"
                fill="#172A45"
                fillOpacity="0.08"
              />
              {/* Main stroke curve */}
              <path
                d="M20,100 C70,96 90,72 150,68 C210,64 250,42 320,28 C370,22 440,22 490,26 C535,34 555,82 580,100"
                fill="none"
                stroke="#172A45"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Interactive Phase Markers */}
              {[
                { id: 'ease' as const, x: 140, y: 69, label: RHYTHM_PHASES[0].title[lang] },
                { id: 'emphasize' as const, x: 270, y: 42, label: RHYTHM_PHASES[1].title[lang] },
                { id: 'hold' as const, x: 420, y: 24, label: RHYTHM_PHASES[2].title[lang] },
              ].map((pt) => {
                const isSelected = activePhaseId === pt.id;
                return (
                  <g
                    key={pt.id}
                    className="cursor-pointer"
                    onClick={() => setActivePhaseId(pt.id)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 10 : 7}
                      fill={isSelected ? '#B8913D' : '#172A45'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pt.x}
                      y={pt.y - 14}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight={isSelected ? '700' : '500'}
                      fill={isSelected ? '#8C6B23' : '#172A45'}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RHYTHM_PHASES.map((phase) => {
              const isSelected = activePhaseId === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhaseId(phase.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-5 border rounded-sm transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#172A45] text-white border-[#172A45]'
                      : 'bg-[#EEF3F7]/50 text-[#1E2E42] border-[#172A45]/12 hover:border-[#B8913D]'
                  }`}
                >
                  <p
                    className={`text-xs font-medium mb-1 ${
                      isSelected ? 'text-[#E5CA8B]' : 'text-[#8C6B23]'
                    }`}
                  >
                    {phase.subtitle[lang]}
                  </p>
                  <h4 className="font-display text-xl font-semibold leading-snug">
                    {phase.title[lang]}
                  </h4>
                  <p
                    className={`text-sm mt-2 leading-relaxed ${
                      isSelected ? 'text-slate-200' : 'text-[#4A5C72]'
                    }`}
                  >
                    {phase.description[lang]}
                  </p>
                  <div className="mt-4 h-1.5 w-full bg-current/15 overflow-hidden rounded-full">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isSelected ? 'bg-[#B8913D]' : 'bg-[#172A45]/55'
                      }`}
                      style={{ width: `${phase.relativeDepth}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Infographic Row: Force Levels (50 / 70 / 90%) + Breath Counts (10–15s / 30–45s) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Force Levels 50%, 70%, 90% */}
          <div className="bg-white border border-[#172A45]/15 p-6 sm:p-8 rounded-sm">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#172A45] mb-6">
              {PRESSURE_UI.pressureHeading[lang]}
            </h3>
            <div className="space-y-4">
              {PRESSURE_LEVELS.map((level) => {
                const isActive = activePressure === level.id;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => setActivePressure(level.id)}
                    aria-pressed={isActive}
                    className={`w-full text-left p-4 border rounded-sm transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#B8913D] bg-[#EEF3F7]/75'
                        : 'border-[#172A45]/12 bg-white hover:bg-[#EEF3F7]/40'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <span className="font-semibold text-[#172A45] text-base">
                        {level.label[lang]}
                      </span>
                      <span className="font-display text-2xl font-semibold text-[#8C6B23] tabular-nums">
                        {level.percent}%
                      </span>
                    </div>
                    <div className="h-3 w-full bg-[#172A45]/10 rounded-sm overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          level.percent === 50
                            ? 'bg-[#C9A85C]'
                            : level.percent === 70
                              ? 'bg-[#B8913D]'
                              : 'bg-[#172A45]'
                        }`}
                        style={{ width: `${level.percent}%` }}
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A5C72] mt-2">{level.detail[lang]}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Breath Counts: Short (10-15s) vs Long (30-45s) */}
          <div className="bg-white border border-[#172A45]/15 p-6 sm:p-8 rounded-sm flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-[#8C6B23] text-sm font-medium mb-1">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{PRESSURE_UI.timingHeading[lang]}</span>
              </div>
              <p className="text-sm text-[#4A5C72]">{PRESSURE_UI.timingSubnote[lang]}</p>
            </div>

            <div className="space-y-5 flex-1 flex flex-col justify-center">
              {BREATH_COUNTS.map((item) => (
                <div
                  key={item.id}
                  className="p-5 bg-[#EEF3F7]/70 border border-[#172A45]/12 rounded-sm"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-display text-xl font-semibold text-[#172A45]">
                        {item.name[lang]}
                      </h4>
                      <p className="text-sm font-medium text-[#8C6B23]">{item.usage[lang]}</p>
                    </div>
                    <div className="text-right tabular-nums">
                      <span className="font-display text-3xl font-semibold text-[#172A45]">
                        {item.seconds}
                      </span>
                      <span className="text-sm text-[#4A5C72] ml-1.5">{item.unit[lang]}</span>
                    </div>
                  </div>

                  {/* Proportional Visual Scale (0–45s scale) */}
                  <div className="my-3">
                    <div className="h-3 w-full bg-white border border-[#172A45]/10 rounded-sm overflow-hidden">
                      <div
                        className={`h-full ${
                          item.id === 'short' ? 'bg-[#B8913D]' : 'bg-[#172A45]'
                        }`}
                        style={{ width: `${item.maxBarPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-[#4A5C72] tabular-nums mt-1">
                      <span>0</span>
                      <span>15</span>
                      <span>30</span>
                      <span>45 {item.unit[lang]}</span>
                    </div>
                  </div>

                  <p className="text-sm text-[#4A5C72] leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
