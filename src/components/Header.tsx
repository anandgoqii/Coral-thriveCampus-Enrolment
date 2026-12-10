import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language } from '../types/programme';
import { CONTENT } from '../data/content';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  onStartEnrolment: () => void;
  isEnrolmentView: boolean;
  onExitEnrolment: () => void;
}

const SECTION_IDS = ['pillars', 'how-it-works', 'know-programme', 'privacy', 'faqs'] as const;

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  onStartEnrolment,
  isEnrolmentView,
  onExitEnrolment,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const t = CONTENT[lang];

  const navLinks = [
    { id: 'pillars', href: '#pillars', label: t.nav.programme },
    { id: 'how-it-works', href: '#how-it-works', label: t.nav.howItWorks },
    { id: 'know-programme', href: '#know-programme', label: t.nav.dayInLife },
    { id: 'privacy', href: '#privacy', label: t.nav.privacy },
    { id: 'faqs', href: '#faqs', label: t.nav.faqs },
  ];

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isEnrolmentView) {
      setActiveSection('');
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isEnrolmentView]);

  const handleNavClick = (id: string, href: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    if (isEnrolmentView) {
      onExitEnrolment();
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const enrolButtonLabel = lang === 'ar' ? 'تسجيل طفلي' : 'Enrol my child';
  const poweredByLabel =
    lang === 'ar' ? 'بدعم من GOQii thriveCampus' : 'Powered by GOQii thriveCampus';

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-200 ${
        isScrolled
          ? 'border-[#DCE5F0] bg-[#F3EBDD]/95 shadow-xs backdrop-blur-md'
          : 'border-[#EAE1D2] bg-[#F3EBDD]'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-all duration-200 sm:px-6 lg:gap-6 lg:px-8 ${
          isScrolled ? 'h-16' : 'h-[74px]'
        }`}
      >
        {/* Zone 1: Coral International School logo + name + Powered by GOQii thriveCampus */}
        <a
          href="#top"
          onClick={(e) => {
            setActiveSection('');
            if (isEnrolmentView) {
              e.preventDefault();
              onExitEnrolment();
            }
          }}
          className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] focus-visible:ring-offset-2 sm:gap-3"
        >
          <BrandMark
            className={`shrink-0 transition-all duration-200 ${
              isScrolled ? 'h-8 w-8' : 'h-9 w-9'
            }`}
          />
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="max-w-[150px] truncate text-sm font-bold tracking-tight text-[#023E7A] sm:max-w-none sm:text-base">
              {t.brand.schoolName}
            </span>
            <span className="max-w-[150px] truncate text-[11px] font-medium text-[#5A6478] sm:max-w-none">
              {poweredByLabel}
            </span>
          </div>
        </a>

        {/* Zone 2: Primary Navigation Links (Desktop) */}
        {!isEnrolmentView ? (
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className={`group relative whitespace-nowrap shrink-0 rounded py-1.5 text-[13px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] xl:text-sm ${
                    isActive
                      ? 'font-bold text-[#023E7A]'
                      : 'font-medium text-[#1E2A3B]/85 hover:text-[#0359AE]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full transition-opacity duration-150 ${
                      isActive ? 'bg-[#0359AE] opacity-100' : 'bg-[#0359AE]/45 opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        ) : (
          <div className="hidden items-center lg:flex">
            <span className="whitespace-nowrap text-sm font-semibold text-[#023E7A]">
              {t.brand.partnershipTag}
            </span>
          </div>
        )}

        {/* Zone 3: Compact EN | AR switch + Primary CTA + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Compact EN | AR Segmented Switch */}
          <div
            role="group"
            aria-label={lang === 'en' ? 'Language selector' : 'اختيار اللغة'}
            className="inline-flex shrink-0 items-center rounded-lg border border-[#EAE1D2] bg-[#EAE1D2]/70 p-0.5 text-[11px] font-bold sm:text-xs"
          >
            <button
              type="button"
              onClick={() => lang !== 'en' && onToggleLang()}
              aria-pressed={lang === 'en'}
              aria-label="English"
              className={`min-h-[32px] rounded-md px-2 py-1 transition-colors duration-150 sm:px-2.5 ${
                lang === 'en'
                  ? 'bg-white text-[#023E7A] shadow-xs'
                  : 'text-[#5A6478] hover:text-[#1E2A3B]'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="px-0.5 text-[10px] font-normal text-[#5A6478]/50">
              |
            </span>
            <button
              type="button"
              onClick={() => lang !== 'ar' && onToggleLang()}
              aria-pressed={lang === 'ar'}
              aria-label="العربية"
              className={`min-h-[32px] rounded-md px-2 py-1 transition-colors duration-150 sm:px-2.5 ${
                lang === 'ar'
                  ? 'bg-white text-[#023E7A] shadow-xs'
                  : 'text-[#5A6478] hover:text-[#1E2A3B]'
              }`}
            >
              AR
            </button>
          </div>

          {!isEnrolmentView ? (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartEnrolment();
              }}
              className="inline-flex min-h-[38px] items-center whitespace-nowrap shrink-0 rounded-lg bg-[#0359AE] px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#023E7A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] focus-visible:ring-offset-2 sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-sm"
            >
              <span className="sm:hidden">{lang === 'ar' ? 'تسجيل' : 'Enrol'}</span>
              <span className="hidden sm:inline">{enrolButtonLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onExitEnrolment}
              className="inline-flex min-h-[38px] items-center whitespace-nowrap shrink-0 rounded-lg border border-[#DCE5F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#023E7A] transition-colors duration-150 hover:bg-[#F7F3EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] sm:min-h-[40px] sm:px-3.5 sm:py-2 sm:text-sm"
            >
              {t.nav.backToHome}
            </button>
          )}

          {!isEnrolmentView && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#EAE1D2] bg-white/80 text-[#023E7A] transition-colors hover:bg-white lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile & Tablet Hamburger Drawer */}
      {!isEnrolmentView && mobileMenuOpen && (
        <div className="border-t border-[#EAE1D2] bg-[#F7F3EA] px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.id, link.href)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-white font-bold text-[#023E7A] shadow-xs'
                      : 'font-medium text-[#1E2A3B] hover:bg-white/70 hover:text-[#0359AE]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-[#EAE1D2] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartEnrolment();
              }}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0359AE] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#023E7A]"
            >
              {enrolButtonLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
