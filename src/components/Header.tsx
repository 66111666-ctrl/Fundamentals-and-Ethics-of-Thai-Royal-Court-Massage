import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_TEXT } from '../data/content';
import type { Lang } from '../types';

interface HeaderProps {
  lang: Lang;
  activeSection: string;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({ lang, activeSection, onChangeLang, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#172A45] text-white border-b border-[#B8913D]/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-base sm:text-lg font-semibold tracking-wide text-white whitespace-nowrap shrink-0 hover:text-[#E5CA8B] transition-colors"
        >
          {SITE_TEXT.brandShort[lang]}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'th' ? 'เมนูนำทางหลัก' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-200"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#E5CA8B]' : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label[lang]}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#B8913D]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: TH | EN switcher (always top-right) + mobile menu trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'th' ? 'เลือกภาษา' : 'Select language'}
            className="inline-flex items-center border border-[#B8913D]/60 rounded-md overflow-hidden bg-[#0F1D32]/60"
          >
            <button
              type="button"
              onClick={() => onChangeLang('th')}
              aria-pressed={lang === 'th'}
              className={`min-h-[36px] px-3 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-colors cursor-pointer ${
                lang === 'th'
                  ? 'bg-[#B8913D] text-[#0F1D32]'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              TH
            </button>
            <span className="h-5 w-px bg-[#B8913D]/40" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[36px] px-3 text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#B8913D] text-[#0F1D32]'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? SITE_TEXT.menuToggleClose[lang] : SITE_TEXT.menuToggleOpen[lang]
            }
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label={lang === 'th' ? 'เมนูนำทางมือถือ' : 'Mobile navigation'}
          className="lg:hidden border-t border-[#B8913D]/30 bg-[#0F1D32] px-4 py-3 animate-gentle-fade"
        >
          <ul className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center min-h-[44px] px-3 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#B8913D]/20 text-[#E5CA8B]'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label[lang]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
