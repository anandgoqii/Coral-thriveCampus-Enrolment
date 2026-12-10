import React, { useState } from 'react';
import { Globe, X } from 'lucide-react';
import { Language, PolicyKey } from '../types/programme';
import { CONTENT } from '../data/content';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
  onJumpToKnowProgramme?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onToggleLang,
  onJumpToKnowProgramme,
}) => {
  const t = CONTENT[lang];
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const handleLinkClick = (key: PolicyKey) => {
    if (key === 'about' && onJumpToKnowProgramme) {
      onJumpToKnowProgramme();
      return;
    }
    setActivePolicy(key);
  };

  return (
    <footer className="border-t-2 border-[#FB001F] bg-[#023E7A] px-4 py-11 text-center text-sm text-white">
      <div className="mx-auto max-w-4xl">
        <p className="font-medium text-white">{t.footer.initiativeLine}</p>
        <p className="mt-2.5 text-xs text-[#D9E6F6]">{t.footer.companyLine}</p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-semibold">
          {t.footer.links.map((link, idx) => (
            <React.Fragment key={link.key}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#FB001F]">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => handleLinkClick(link.key)}
                className="underline underline-offset-4 decoration-white/40 transition-colors hover:text-[#D9E6F6] hover:decoration-[#FB001F]"
              >
                {link.label}
              </button>
            </React.Fragment>
          ))}
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.languageToggle}</span>
          </button>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2A3B]/55 p-4 text-start backdrop-blur-xs"
        >
          <div className="w-full max-w-xl rounded-2xl border border-[#DCE5F0] bg-white p-6 text-[#1E2A3B] shadow-xl sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE5F0] pb-4">
              <h3 id="policy-modal-title" className="text-lg font-bold text-[#023E7A]">
                {t.footer.policies[activePolicy].title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label={t.privacy.closeLabel}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#DCE5F0] text-[#5A6478] hover:bg-[#F7F3EA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5A6478]">
              {t.footer.policies[activePolicy].paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end border-t border-[#DCE5F0] pt-4">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="min-h-[44px] rounded-xl bg-[#0359AE] px-5 py-2 text-sm font-semibold text-white hover:bg-[#023E7A]"
              >
                {t.privacy.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
