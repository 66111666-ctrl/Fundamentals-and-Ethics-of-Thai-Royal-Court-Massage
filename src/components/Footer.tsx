import { ArrowUp } from 'lucide-react';
import { SITE_TEXT } from '../data/content';
import type { Lang } from '../types';
import { RoyalDivider } from './RoyalDivider';

interface FooterProps {
  lang: Lang;
  onBackToTop: () => void;
}

export function Footer({ lang, onBackToTop }: FooterProps) {
  return (
    <footer className="bg-[#172A45] text-slate-200 border-t border-[#B8913D]/45 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-display text-xl sm:text-2xl font-semibold text-white">
          {SITE_TEXT.title[lang]}
        </p>

        <RoyalDivider tone="gold" className="my-5 max-w-xs mx-auto" />

        <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {SITE_TEXT.footerNote[lang]}
        </p>
        <p className="text-xs text-[#E5CA8B]/90 mt-2">{SITE_TEXT.footerScopeNote[lang]}</p>

        <div className="mt-7">
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-sm font-medium border border-[#B8913D]/60 text-[#E5CA8B] hover:bg-[#B8913D] hover:text-[#0F1D32] rounded-sm transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>{SITE_TEXT.backToTop[lang]}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
