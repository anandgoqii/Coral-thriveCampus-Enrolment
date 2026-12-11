import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Database, EyeOff, FileCheck2, Lock, Shield, X } from 'lucide-react';
import { Language } from '../types/programme';
import { ASSETS, CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface PrivacySectionProps {
  lang: Language;
}

export const PrivacySection: React.FC<PrivacySectionProps> = ({ lang }) => {
  const t = CONTENT[lang];
  const [consentModalOpen, setConsentModalOpen] = useState(false);

  const icons = [
    <Lock key="cohort" className="h-5 w-5" aria-hidden="true" />,
    <Shield key="age" className="h-5 w-5" aria-hidden="true" />,
    <Database key="ksa" className="h-5 w-5" aria-hidden="true" />,
    <EyeOff key="thirdparty" className="h-5 w-5" aria-hidden="true" />,
    <FileCheck2 key="withdraw" className="h-5 w-5" aria-hidden="true" />,
  ];

  const renderHighlighted = (text: string, highlight?: string) => {
    if (!highlight || !text.includes(highlight)) return text;
    const [before, after] = text.split(highlight);
    return (
      <>
        {before}
        <strong className="font-bold text-[#023E7A]">{highlight}</strong>
        {after}
      </>
    );
  };

  return (
    <section id="privacy" className="border-t border-[#EAE1D2] bg-[#F7F3EA] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold tracking-wider text-[#FB001F] sm:text-sm">
              {t.privacy.eyebrow}
            </p>
            <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[#023E7A] sm:text-3xl lg:text-4xl">
              {t.privacy.headline}
            </h2>
          </motion.div>

          <button
            type="button"
            onClick={() => setConsentModalOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-[#DCE5F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0359AE] shadow-xs transition-colors hover:border-[#0359AE]/40 hover:bg-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE]"
          >
            {t.privacy.viewConsentCta}
          </button>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.privacy.bullets.map((bullet, idx) => (
            <motion.div
              key={bullet.text}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="flex items-start gap-4 rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-xs"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F8F2] text-[#2E9B70]">
                {icons[idx % icons.length]}
              </div>
              <p className="text-sm leading-relaxed text-[#1E2A3B] sm:text-base">
                {renderHighlighted(bullet.text, bullet.highlight)}
              </p>
            </motion.div>
          ))}

          {/* 6th Grid Card — Parent-School Trust Visual */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.25 }}
            className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-xs md:aspect-auto md:min-h-[140px]"
          >
            <EditorialImage
              src={ASSETS.privacyTrust}
              alt={t.privacy.imageAlt}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* Bilingual Consent Statement Modal */}
      {consentModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2A3B]/45 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE5F0] pb-4">
              <h3 id="consent-modal-title" className="text-lg font-bold text-[#023E7A] sm:text-xl">
                {t.privacy.consentModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setConsentModalOpen(false)}
                aria-label={t.privacy.closeLabel}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#DCE5F0] text-[#5A6478] hover:bg-[#F7F3EA] hover:text-[#023E7A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div dir="ltr">
                <p className="text-xs font-bold text-[#0359AE]">English</p>
                <p className="mt-2 text-sm leading-relaxed text-[#1E2A3B]">
                  {CONTENT.en.enrolment.step2.consentIntro}
                </p>
                <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-[#1E2A3B]">
                  {CONTENT.en.enrolment.step2.consentBullets.map((b) => (
                    <li key={b.lead}>
                      <strong>{b.lead}</strong> {b.body}
                    </li>
                  ))}
                </ul>
              </div>

              <div dir="rtl" className="border-t border-[#DCE5F0] pt-6">
                <p className="text-xs font-bold text-[#0359AE]">العربية</p>
                <p className="mt-2 text-sm leading-relaxed text-[#1E2A3B]">
                  {CONTENT.ar.enrolment.step2.consentIntro}
                </p>
                <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-[#1E2A3B]">
                  {CONTENT.ar.enrolment.step2.consentBullets.map((b) => (
                    <li key={b.lead}>
                      <strong>{b.lead}</strong> {b.body}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex justify-end border-t border-[#DCE5F0] pt-4">
              <button
                type="button"
                onClick={() => setConsentModalOpen(false)}
                className="min-h-[44px] rounded-xl bg-[#0359AE] px-5 py-2 text-sm font-semibold text-white hover:bg-[#023E7A]"
              >
                {t.privacy.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
