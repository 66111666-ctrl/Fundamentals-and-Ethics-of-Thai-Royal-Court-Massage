import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  LINE_SEQUENCE_STEPS,
  SECTION_HEADERS,
  SEQUENCE_UI,
} from '../data/content';
import type { Lang } from '../types';
import { getNextStep } from '../utils/navigation';
import { SafeImage } from './SafeImage';
import { SectionHeader } from './SectionHeader';

interface LineSequenceSectionProps {
  lang: Lang;
}

export function LineSequenceSection({ lang }: LineSequenceSectionProps) {
  const [currentStepNum, setCurrentStepNum] = useState<number>(1);
  const totalSteps = LINE_SEQUENCE_STEPS.length;
  const activeStep =
    LINE_SEQUENCE_STEPS.find((s) => s.step === currentStepNum) ?? LINE_SEQUENCE_STEPS[0];
  const header = SECTION_HEADERS.sequence;

  const supineSteps = LINE_SEQUENCE_STEPS.filter((s) => s.group === 'supine');
  const sidelyingSteps = LINE_SEQUENCE_STEPS.filter((s) => s.group === 'sidelying');

  return (
    <section id="sequence" className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number={header.number}
          title={header.title[lang]}
          subtitle={header.subtitle[lang]}
          lang={lang}
        />

        {/* Grouped 8-Step Horizontal Stepper Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
          {/* Supine Group (Steps 1–3) */}
          <div className="lg:col-span-5 bg-[#EEF3F7]/70 border border-[#172A45]/12 p-4 rounded-sm">
            <p className="text-xs font-semibold text-[#8C6B23] mb-3">
              {SEQUENCE_UI.supineLabel[lang]}
            </p>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label={SEQUENCE_UI.supineShort[lang]}>
              {supineSteps.map((step) => {
                const isActive = step.step === currentStepNum;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setCurrentStepNum(step.step)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`min-h-[54px] p-2 border rounded-sm text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                      isActive
                        ? 'bg-[#172A45] text-white border-[#172A45] shadow-sm'
                        : 'bg-white text-[#1E2E42] border-[#172A45]/15 hover:border-[#B8913D]'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isActive ? 'text-[#E5CA8B]' : 'text-[#8C6B23]'
                      }`}
                    >
                      {step.step}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-tight">
                      {step.title[lang]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Side-lying Group (Steps 4–8) */}
          <div className="lg:col-span-7 bg-[#EEF3F7]/70 border border-[#172A45]/12 p-4 rounded-sm">
            <p className="text-xs font-semibold text-[#8C6B23] mb-3">
              {SEQUENCE_UI.sidelyingLabel[lang]}
            </p>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2" role="group" aria-label={SEQUENCE_UI.sidelyingShort[lang]}>
              {sidelyingSteps.map((step) => {
                const isActive = step.step === currentStepNum;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setCurrentStepNum(step.step)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`min-h-[54px] px-1 py-2 border rounded-sm text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                      isActive
                        ? 'bg-[#172A45] text-white border-[#172A45] shadow-sm'
                        : 'bg-white text-[#1E2E42] border-[#172A45]/15 hover:border-[#B8913D]'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isActive ? 'text-[#E5CA8B]' : 'text-[#8C6B23]'
                      }`}
                    >
                      {step.step}
                    </span>
                    <span className="text-[11px] sm:text-sm font-medium leading-tight">
                      {step.title[lang]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Step Content Panel with Large Image Frame */}
        <div
          key={activeStep.step}
          className="bg-[#EEF3F7]/65 border border-[#172A45]/15 p-5 sm:p-8 rounded-sm animate-gentle-fade"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Image Frame (Always present for all 8 steps) */}
            <figure className="lg:col-span-7">
              <div className="bg-white border border-[#B8913D]/55 p-3 sm:p-4">
                <SafeImage
                  src={activeStep.image}
                  alt={activeStep.caption[lang]}
                  containerClassName="aspect-[16/10] bg-white"
                  fit="contain"
                />
              </div>
              <figcaption className="mt-3 text-center text-sm text-[#4A5C72]">
                {activeStep.caption[lang]}
              </figcaption>
            </figure>

            {/* Step Instructions Column */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#8C6B23] mb-2">
                  <span className="tabular-nums">
                    {SEQUENCE_UI.stepLabel[lang]} {activeStep.step} {SEQUENCE_UI.ofLabel[lang]}{' '}
                    {totalSteps}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeStep.group === 'supine'
                      ? SEQUENCE_UI.supineShort[lang]
                      : SEQUENCE_UI.sidelyingShort[lang]}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#172A45] leading-snug">
                  {activeStep.step}. {activeStep.title[lang]}
                </h3>

                <p className="mt-3 text-base text-[#1E2E42] font-medium leading-relaxed">
                  {activeStep.summary[lang]}
                </p>

                {activeStep.timingNote && (
                  <p className="mt-3 py-2 px-3 bg-white border border-[#B8913D]/40 text-sm font-medium text-[#172A45]">
                    {activeStep.timingNote[lang]}
                  </p>
                )}

                <div className="my-5 h-px w-full bg-[#172A45]/12" aria-hidden="true" />

                <h4 className="text-sm font-semibold text-[#172A45] mb-3">
                  {SEQUENCE_UI.methodHeading[lang]}
                </h4>
                <ul className="space-y-2.5 text-sm sm:text-[0.95rem] text-[#1E2E42] leading-relaxed">
                  {activeStep.details[lang].map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 shrink-0 rotate-45 bg-[#B8913D]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prev / Next Navigation Buttons */}
              <div className="mt-8 pt-5 border-t border-[#172A45]/12 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={currentStepNum === 1}
                  onClick={() => setCurrentStepNum((s) => getNextStep(s, -1, totalSteps))}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold border border-[#172A45]/25 rounded-sm bg-white text-[#172A45] hover:border-[#B8913D] hover:bg-[#EEF3F7] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{SEQUENCE_UI.prevButton[lang]}</span>
                </button>

                <button
                  type="button"
                  disabled={currentStepNum === totalSteps}
                  onClick={() => setCurrentStepNum((s) => getNextStep(s, 1, totalSteps))}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold rounded-sm bg-[#172A45] text-white hover:bg-[#0F1D32] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{SEQUENCE_UI.nextButton[lang]}</span>
                  <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
