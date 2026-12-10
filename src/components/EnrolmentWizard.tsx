import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  Info,
  Lock,
  Smartphone,
} from 'lucide-react';
import {
  ChildDetails,
  EnrolmentState,
  EnrolmentStep,
  Language,
} from '../types/programme';
import { CONTENT, UNIT_PRICE_SAR, VAT_RATE } from '../data/content';

interface EnrolmentWizardProps {
  lang: Language;
  state: EnrolmentState;
  onChange: React.Dispatch<React.SetStateAction<EnrolmentState>>;
  onExitEnrolment: () => void;
  onResetEnrolment: () => void;
}

function isValidSaudiMobile(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, '');
  return /^(05\d{8}|\+9665\d{8}|9665\d{8})$/.test(digits);
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export const EnrolmentWizard: React.FC<EnrolmentWizardProps> = ({
  lang,
  state,
  onChange,
  onExitEnrolment,
  onResetEnrolment,
}) => {
  const t = CONTENT[lang];
  const otherLang: Language = lang === 'en' ? 'ar' : 'en';

  const [step1Error, setStep1Error] = useState<string | null>(null);
  const [step2Error, setStep2Error] = useState<string | null>(null);
  const [showOtherConsentLang, setShowOtherConsentLang] = useState(false);

  const count = state.children.length;
  const subtotal = count * UNIT_PRICE_SAR;
  const vat = subtotal * VAT_RATE;
  const total = subtotal + vat;

  const updateParent = (patch: Partial<EnrolmentState['parent']>) => {
    setStep1Error(null);
    onChange((prev) => ({
      ...prev,
      parent: { ...prev.parent, ...patch },
    }));
  };

  const updateChild = (id: string, patch: Partial<ChildDetails>) => {
    setStep1Error(null);
    onChange((prev) => ({
      ...prev,
      children: prev.children.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const addChild = () => {
    const newChild: ChildDetails = {
      id: `child-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      fullName: '',
      section: '',
      grade: '',
      dateOfBirth: '',
    };
    onChange((prev) => ({
      ...prev,
      children: [...prev.children, newChild],
    }));
  };

  const removeChild = (id: string) => {
    if (state.children.length <= 1) return;
    onChange((prev) => ({
      ...prev,
      children: prev.children.filter((c) => c.id !== id),
    }));
  };

  const goToStep = (step: EnrolmentStep) => {
    onChange((prev) => ({ ...prev, step }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = t.enrolment.step1.errors;

    if (!state.parent.fullName.trim()) {
      setStep1Error(errs.parentName);
      return;
    }
    if (!state.parent.relationship) {
      setStep1Error(errs.relationship);
      return;
    }
    if (!isValidSaudiMobile(state.parent.mobile)) {
      setStep1Error(errs.mobile);
      return;
    }
    if (!isValidEmail(state.parent.email)) {
      setStep1Error(errs.email);
      return;
    }

    const allChildrenComplete =
      state.children.length > 0 &&
      state.children.every(
        (c) => c.fullName.trim() && c.section && c.grade && c.dateOfBirth
      );

    if (!allChildrenComplete) {
      setStep1Error(errs.childIncomplete);
      return;
    }

    setStep1Error(null);
    goToStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.mainConsentAccepted) {
      setStep2Error(t.enrolment.step2.consentError);
      return;
    }
    setStep2Error(null);
    goToStep(3);
  };

  const handleStep3Submit = (e: React.FormEvent) => {
    e.preventDefault();
    onChange((prev) => ({
      ...prev,
      step: 4,
      confirmationRef: prev.confirmationRef || `PROTO-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toISOString(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const payButtonLabel =
    state.paymentMethod === 'school'
      ? t.enrolment.step3.confirmReserveCta
      : state.paymentMethod === 'apple'
      ? t.enrolment.step3.applePayCta
      : t.enrolment.step3.payNowCta;

  return (
    <section className="min-h-[calc(100vh-72px)] bg-[#F7F3EA] py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5">
          <button
            type="button"
            onClick={onExitEnrolment}
            className="text-sm font-semibold text-[#0359AE] underline underline-offset-4 hover:text-[#023E7A]"
          >
            {t.nav.backToHome}
          </button>
        </div>

        {/* 3-Step Coral Blue Progress Header (shown on steps 1–3) */}
        {state.step <= 3 && (
          <div className="mb-6 rounded-2xl border border-[#DCE5F0] bg-white p-5 shadow-xs sm:p-6">
            <ol className="grid grid-cols-3 gap-3">
              {t.enrolment.progressLabels.map((label, idx) => {
                const stepNum = (idx + 1) as 1 | 2 | 3;
                const isDone = state.step > stepNum;
                const isActive = state.step === stepNum;
                return (
                  <li
                    key={label}
                    className={`flex items-center gap-2.5 rounded-xl border p-3 transition-colors ${
                      isActive
                        ? 'border-[#0359AE] bg-[#F5F8FD]'
                        : isDone
                        ? 'border-[#2E9B70]/35 bg-[#F2F8F2]'
                        : 'border-[#DCE5F0] bg-[#FAF7F2]'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                        isActive
                          ? 'bg-[#0359AE] text-white'
                          : isDone
                          ? 'bg-[#2E9B70] text-white'
                          : 'bg-[#EAE1D2] text-[#5A6478]'
                      }`}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : stepNum}
                    </span>
                    <span
                      className={`text-xs font-semibold sm:text-sm ${
                        isActive
                          ? 'text-[#023E7A]'
                          : isDone
                          ? 'text-[#2E9B70]'
                          : 'text-[#5A6478]'
                      }`}
                    >
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* STEP 1 — Child details */}
        {state.step === 1 && (
          <motion.form
            key="step1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            onSubmit={handleStep1Submit}
            noValidate
            className="rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-xs sm:p-9"
          >
            <h2 className="text-2xl font-bold text-[#023E7A]">{t.enrolment.step1.title}</h2>
            <p className="mt-1.5 text-sm text-[#5A6478]">{t.enrolment.step1.subtitle}</p>

            <h3 className="mt-7 text-xs font-bold tracking-wider text-[#FB001F]">
              {t.enrolment.step1.parentHeading}
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="parent-name"
                  className="block text-xs font-semibold text-[#023E7A]"
                >
                  {t.enrolment.step1.fullName}
                </label>
                <input
                  id="parent-name"
                  type="text"
                  required
                  value={state.parent.fullName}
                  onChange={(e) => updateParent({ fullName: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE5F0] bg-white px-3.5 py-2 text-sm text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none focus:ring-2 focus:ring-[#0359AE]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="parent-relation"
                  className="block text-xs font-semibold text-[#023E7A]"
                >
                  {t.enrolment.step1.relationship}
                </label>
                <select
                  id="parent-relation"
                  required
                  value={state.parent.relationship}
                  onChange={(e) =>
                    updateParent({
                      relationship: e.target.value as EnrolmentState['parent']['relationship'],
                    })
                  }
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE5F0] bg-white px-3.5 py-2 text-sm text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none focus:ring-2 focus:ring-[#0359AE]/15"
                >
                  <option value="">{t.enrolment.step1.relationPlaceholder}</option>
                  <option value="father">{t.enrolment.step1.relations.father}</option>
                  <option value="mother">{t.enrolment.step1.relations.mother}</option>
                  <option value="guardian">{t.enrolment.step1.relations.guardian}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="parent-mobile"
                  className="block text-xs font-semibold text-[#023E7A]"
                >
                  {t.enrolment.step1.mobile}
                </label>
                <input
                  id="parent-mobile"
                  type="tel"
                  dir="ltr"
                  required
                  placeholder={t.enrolment.step1.mobilePlaceholder}
                  value={state.parent.mobile}
                  onChange={(e) => updateParent({ mobile: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE5F0] bg-white px-3.5 py-2 text-sm text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none focus:ring-2 focus:ring-[#0359AE]/15"
                />
                <p className="mt-1 text-xs text-[#5A6478]">{t.enrolment.step1.mobileHint}</p>
              </div>

              <div>
                <label
                  htmlFor="parent-email"
                  className="block text-xs font-semibold text-[#023E7A]"
                >
                  {t.enrolment.step1.email}
                </label>
                <input
                  id="parent-email"
                  type="email"
                  dir="ltr"
                  required
                  value={state.parent.email}
                  onChange={(e) => updateParent({ email: e.target.value })}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE5F0] bg-white px-3.5 py-2 text-sm text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none focus:ring-2 focus:ring-[#0359AE]/15"
                />
              </div>
            </div>

            <h3 className="mt-8 text-xs font-bold tracking-wider text-[#FB001F]">
              {t.enrolment.step1.childrenHeading}
            </h3>

            <div className="mt-3 space-y-4">
              {state.children.map((child, idx) => (
                <div
                  key={child.id}
                  className="rounded-xl border border-[#EAE1D2] bg-[#FAF7F2] p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#023E7A]">
                      {t.enrolment.step1.childLabel} {idx + 1}
                    </h4>
                    {state.children.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeChild(child.id)}
                        className="text-xs font-semibold text-[#FB001F] hover:underline"
                      >
                        {t.enrolment.step1.removeChild}
                      </button>
                    )}
                  </div>

                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`child-name-${child.id}`}
                        className="block text-xs font-semibold text-[#023E7A]"
                      >
                        {t.enrolment.step1.childName}
                      </label>
                      <input
                        id={`child-name-${child.id}`}
                        type="text"
                        required
                        value={child.fullName}
                        onChange={(e) => updateChild(child.id, { fullName: e.target.value })}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE5F0] bg-white px-3.5 py-2 text-sm text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none focus:ring-2 focus:ring-[#0359AE]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`child-section-${child.id}`}
                        className="block text-xs font-semibold text-[#023E7A]"
                      >
                        {t.enrolment.step1.section}
                      </label>
                      <select
                        id={`child-section-${child.id}`}
                        required
                        value={child.section}
                        onChange={(e) =>
                          updateChild(child.id, {
                            section: e.target.value as ChildDetails['section'],
                          })
                        }
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE5F0] bg-white px-3.5 py-2 text-sm text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none focus:ring-2 focus:ring-[#0359AE]/15"
                      >
                        <option value="">{t.enrolment.step1.sectionPlaceholder}</option>
                        <option value="boys">{t.enrolment.step1.sectionOptions.boys}</option>
                        <option value="girls">{t.enrolment.step1.sectionOptions.girls}</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`child-grade-${child.id}`}
                        className="block text-xs font-semibold text-[#023E7A]"
                      >
                        {t.enrolment.step1.grade}
                      </label>
                      <select
                        id={`child-grade-${child.id}`}
                        required
                        value={child.grade}
                        onChange={(e) => updateChild(child.id, { grade: e.target.value })}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE5F0] bg-white px-3.5 py-2 text-sm text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none focus:ring-2 focus:ring-[#0359AE]/15"
                      >
                        <option value="">{t.enrolment.step1.gradePlaceholder}</option>
                        {t.enrolment.step1.grades.map((g) => (
                          <option key={g.value} value={g.value}>
                            {g.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`child-dob-${child.id}`}
                        className="block text-xs font-semibold text-[#023E7A]"
                      >
                        {t.enrolment.step1.dob}
                      </label>
                      <input
                        id={`child-dob-${child.id}`}
                        type="date"
                        required
                        value={child.dateOfBirth}
                        onChange={(e) => updateChild(child.id, { dateOfBirth: e.target.value })}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#DCE5F0] bg-white px-3.5 py-2 text-sm text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none focus:ring-2 focus:ring-[#0359AE]/15"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addChild}
              className="mt-3 min-h-[44px] w-full rounded-xl border border-dashed border-[#DCE5F0] bg-white px-4 py-3 text-sm font-semibold text-[#0359AE] transition-colors hover:border-[#0359AE] hover:bg-[#FAF7F2]"
            >
              {t.enrolment.step1.addChild}
            </button>

            {step1Error && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-xl border border-[#FB001F]/25 bg-[#FFF5F5] px-4 py-3 text-sm font-medium text-[#B13232]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-[#FB001F]" aria-hidden="true" />
                <span>{step1Error}</span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onExitEnrolment}
                className="min-h-[46px] flex-1 rounded-xl border border-[#DCE5F0] bg-white px-5 py-2.5 text-sm font-bold text-[#023E7A] hover:bg-[#F7F3EA]"
              >
                {t.enrolment.step1.cancelCta}
              </button>
              <button
                type="submit"
                className="min-h-[46px] flex-1 rounded-xl bg-[#0359AE] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#023E7A]"
              >
                {t.enrolment.step1.continueCta}
              </button>
            </div>
          </motion.form>
        )}

        {/* STEP 2 — Parental consent */}
        {state.step === 2 && (
          <motion.form
            key="step2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            onSubmit={handleStep2Submit}
            className="rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-xs sm:p-9"
          >
            <h2 className="text-2xl font-bold text-[#023E7A]">{t.enrolment.step2.title}</h2>
            <p className="mt-1.5 text-sm text-[#5A6478]">{t.enrolment.step2.subtitle}</p>

            <div className="mt-6 max-h-[380px] overflow-y-auto rounded-xl border border-[#EAE1D2] bg-[#FAF7F2] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE1D2] pb-3">
                <h3 className="text-base font-bold text-[#023E7A]">
                  {t.enrolment.step2.consentTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowOtherConsentLang((prev) => !prev)}
                  className="text-xs font-semibold text-[#0359AE] underline underline-offset-4 hover:text-[#023E7A]"
                >
                  {showOtherConsentLang
                    ? t.enrolment.step2.hideOtherLangLabel
                    : t.enrolment.step2.showOtherLangLabel}
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#1E2A3B]">
                {t.enrolment.step2.consentIntro}
              </p>

              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-[#1E2A3B]">
                {t.enrolment.step2.consentBullets.map((b) => (
                  <li key={b.lead}>
                    <strong className="text-[#023E7A]">{b.lead}</strong> {b.body}
                  </li>
                ))}
              </ul>

              {showOtherConsentLang && (
                <div
                  dir={otherLang === 'ar' ? 'rtl' : 'ltr'}
                  className="mt-6 border-t border-[#EAE1D2] pt-5"
                >
                  <h4 className="text-base font-bold text-[#023E7A]">
                    {CONTENT[otherLang].enrolment.step2.consentTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#1E2A3B]">
                    {CONTENT[otherLang].enrolment.step2.consentIntro}
                  </p>
                  <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed text-[#1E2A3B]">
                    {CONTENT[otherLang].enrolment.step2.consentBullets.map((b) => (
                      <li key={b.lead}>
                        <strong className="text-[#023E7A]">{b.lead}</strong> {b.body}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-5 space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DCE5F0] bg-[#FAF7F2] p-4">
                <input
                  type="checkbox"
                  checked={state.mainConsentAccepted}
                  onChange={(e) => {
                    setStep2Error(null);
                    onChange((prev) => ({ ...prev, mainConsentAccepted: e.target.checked }));
                  }}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#0359AE]"
                />
                <span className="text-sm leading-relaxed text-[#1E2A3B]">
                  <strong className="text-[#023E7A]">{t.enrolment.step2.mainCheckboxLead}</strong>
                  {t.enrolment.step2.mainCheckboxBody}
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DCE5F0] bg-[#FAF7F2] p-4">
                <input
                  type="checkbox"
                  checked={state.communicationsOptIn}
                  onChange={(e) =>
                    onChange((prev) => ({ ...prev, communicationsOptIn: e.target.checked }))
                  }
                  className="mt-1 h-4 w-4 shrink-0 accent-[#0359AE]"
                />
                <span className="text-sm leading-relaxed text-[#1E2A3B]">
                  {t.enrolment.step2.commsCheckboxLabel}
                </span>
              </label>
            </div>

            {step2Error && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-xl border border-[#FB001F]/25 bg-[#FFF5F5] px-4 py-3 text-sm font-medium text-[#B13232]"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-[#FB001F]" aria-hidden="true" />
                <span>{step2Error}</span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="min-h-[46px] flex-1 rounded-xl border border-[#DCE5F0] bg-white px-5 py-2.5 text-sm font-bold text-[#023E7A] hover:bg-[#F7F3EA]"
              >
                {t.enrolment.step2.backCta}
              </button>
              <button
                type="submit"
                className="min-h-[46px] flex-1 rounded-xl bg-[#0359AE] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#023E7A]"
              >
                {t.enrolment.step2.continueCta}
              </button>
            </div>
          </motion.form>
        )}

        {/* STEP 3 — Payment */}
        {state.step === 3 && (
          <motion.form
            key="step3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            onSubmit={handleStep3Submit}
            className="rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-xs sm:p-9"
          >
            <h2 className="text-2xl font-bold text-[#023E7A]">{t.enrolment.step3.title}</h2>
            <p className="mt-1.5 text-sm text-[#5A6478]">{t.enrolment.step3.subtitle}</p>

            {/* Order Summary */}
            <div className="mt-6 rounded-xl border border-[#EAE1D2] bg-[#F7F3EA] p-5">
              <h3 className="text-sm font-bold text-[#023E7A]">
                {t.enrolment.step3.orderSummaryTitle}
              </h3>

              <div className="mt-3 space-y-2 text-sm">
                {state.children.map((c, i) => (
                  <div key={c.id} className="flex items-center justify-between gap-2">
                    <span className="text-[#1E2A3B]">
                      {t.enrolment.step3.childRowPrefix} {i + 1}
                      {c.fullName ? ` — ${c.fullName}` : ''}
                    </span>
                    <span className="tabular-nums font-medium text-[#1E2A3B]">
                      SAR {UNIT_PRICE_SAR}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[#5A6478]">
                    {t.enrolment.step3.subtotalLabel} ({count} × SAR {UNIT_PRICE_SAR})
                  </span>
                  <span className="tabular-nums font-medium text-[#1E2A3B]">SAR {subtotal}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5A6478]">{t.enrolment.step3.vatLabel}</span>
                  <span className="tabular-nums font-medium text-[#1E2A3B]">
                    SAR {vat.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[#EAE1D2] pt-3 text-base font-bold text-[#023E7A]">
                  <span>{t.enrolment.step3.totalLabel}</span>
                  <span className="tabular-nums">SAR {total.toFixed(2)}</span>
                </div>
              </div>

              <p className="mt-2 text-end text-xs text-[#5A6478]">{t.enrolment.step3.vatNote}</p>
            </div>

            {/* Payment Methods */}
            <h3 className="mt-6 text-xs font-bold tracking-wider text-[#FB001F]">
              {t.enrolment.step3.paymentMethodHeading}
            </h3>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {t.enrolment.step3.methods.map((method) => {
                const selected = state.paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({ ...prev, paymentMethod: method.id }))
                    }
                    className={`flex flex-col items-center justify-center rounded-xl border-2 p-4 text-center transition-all ${
                      selected
                        ? 'border-[#0359AE] bg-[#F5F8FD]'
                        : 'border-[#DCE5F0] bg-white hover:border-[#0359AE]/45'
                    }`}
                  >
                    <div className="mb-1.5 flex h-7 items-center justify-center text-sm font-bold text-[#023E7A]">
                      {method.id === 'mada' && <CreditCard className="me-1.5 h-4 w-4 text-[#0359AE]" />}
                      {method.id === 'apple' && <Smartphone className="me-1.5 h-4 w-4 text-[#0359AE]" />}
                      {method.id === 'card' && <Lock className="me-1.5 h-4 w-4 text-[#0359AE]" />}
                      {method.id === 'school' && <Building2 className="me-1.5 h-4 w-4 text-[#0359AE]" />}
                      <span>{method.logoLabel}</span>
                    </div>
                    <span className="text-xs font-semibold text-[#1E2A3B]">{method.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Non-collecting Prototype Gateway Notice for Card / Mada / Apple Pay */}
            {state.paymentMethod !== 'school' ? (
              <div className="mt-5 rounded-xl border border-[#EAE1D2] bg-[#FAF7F2] p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0359AE]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-[#023E7A]">
                      {t.enrolment.step3.prototypeGatewayNoteTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A6478]">
                      {t.enrolment.step3.prototypeGatewayNoteBody}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-xl border border-[#EAE1D2] bg-[#FAF7F2] p-4 text-sm leading-relaxed text-[#1E2A3B]">
                <strong className="text-[#023E7A]">{t.enrolment.step3.schoolNoticeLead}</strong>{' '}
                {t.enrolment.step3.schoolNoticeBody}
              </div>
            )}

            <p className="mt-4 text-center text-xs text-[#5A6478]">
              {t.enrolment.step3.securityNote}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="min-h-[46px] flex-1 rounded-xl border border-[#DCE5F0] bg-white px-5 py-2.5 text-sm font-bold text-[#023E7A] hover:bg-[#F7F3EA]"
              >
                {t.enrolment.step3.backCta}
              </button>
              <button
                type="submit"
                className="min-h-[46px] flex-1 rounded-xl bg-[#0359AE] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#023E7A]"
              >
                {payButtonLabel}
              </button>
            </div>
          </motion.form>
        )}

        {/* VIEW: CONFIRMATION */}
        {state.step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-[#DCE5F0] bg-white p-7 text-center shadow-xs sm:p-11"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F2F8F2] text-[#2E9B70] border border-[#2E9B70]/25">
              <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#023E7A] sm:text-3xl">
              {t.enrolment.confirm.title}
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#5A6478] sm:text-base">
              {t.enrolment.confirm.subtitle}
            </p>

            <p className="mx-auto mt-3 max-w-lg rounded-xl border border-[#EAE1D2] bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#5A6478]">
              {t.enrolment.confirm.prototypeNote}
            </p>

            <div className="mx-auto mt-7 max-w-lg rounded-xl border border-[#EAE1D2] bg-[#F7F3EA] p-6 text-start">
              <h3 className="text-sm font-bold text-[#023E7A]">
                {t.enrolment.confirm.nextStepsTitle}
              </h3>
              <ol className="mt-3 list-decimal space-y-2.5 ps-5 text-sm leading-relaxed text-[#1E2A3B]">
                {t.enrolment.confirm.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetEnrolment}
                className="min-h-[44px] rounded-xl border border-[#DCE5F0] bg-white px-6 py-2.5 text-sm font-bold text-[#023E7A] hover:bg-[#F7F3EA]"
              >
                {t.enrolment.confirm.restartCta}
              </button>
              <button
                type="button"
                onClick={onExitEnrolment}
                className="min-h-[44px] rounded-xl bg-[#0359AE] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#023E7A]"
              >
                {t.enrolment.confirm.backHomeCta}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
