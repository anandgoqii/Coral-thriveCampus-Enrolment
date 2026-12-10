export type Language = 'en' | 'ar';

export type EnrolmentStep = 1 | 2 | 3 | 4;

export type StudentSection = 'boys' | 'girls';

export type PaymentMethod = 'mada' | 'apple' | 'card' | 'school';

export interface ChildDetails {
  id: string;
  fullName: string;
  section: StudentSection | '';
  grade: string;
  dateOfBirth: string;
}

export interface ParentDetails {
  fullName: string;
  relationship: 'father' | 'mother' | 'guardian' | '';
  mobile: string;
  email: string;
}

export interface EnrolmentState {
  step: EnrolmentStep;
  parent: ParentDetails;
  children: ChildDetails[];
  mainConsentAccepted: boolean;
  communicationsOptIn: boolean;
  paymentMethod: PaymentMethod;
  confirmationRef: string | null;
  submittedAt: string | null;
}

export type PolicyKey = 'about' | 'privacy' | 'terms' | 'refund' | 'help';
