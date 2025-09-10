export interface CompanyProfile {
  id: string;
  companyName: string;
  contactPersonName: string;
  contactPersonTitle: string;
  phone: string;
  email: string;
  companySize: CompanySize;
  selectedBenefits: BenefitType[];
  employeeLink: string;
  censusDueDate: string;
  createdAt: string;
  updatedAt: string;
}

export type CompanySize = '1-10' | '11-50' | '51-100' | '101-500' | '500+';

export type BenefitType = 'health' | 'dental' | 'vision' | 'life' | 'disability';

export interface EmployeeCensusStatus {
  employeeId: string;
  fullName: string;
  email: string;
  status: 'not_started' | 'in_progress' | 'submitted';
  lastUpdated?: string;
  submittedAt?: string;
}

export interface CreateCompanyProfileRequest {
  companyName: string;
  contactPersonName: string;
  contactPersonTitle: string;
  phone: string;
  email: string;
  companySize: CompanySize;
  selectedBenefits: BenefitType[];
}

export const BENEFIT_OPTIONS: { value: BenefitType; label: string; description: string }[] = [
  { value: 'health', label: 'Health Insurance', description: 'Medical coverage for employees and families' },
  { value: 'dental', label: 'Dental Insurance', description: 'Dental care coverage' },
  { value: 'vision', label: 'Vision Insurance', description: 'Eye care and vision coverage' },
  { value: 'life', label: 'Life Insurance', description: 'Life insurance coverage for employees' },
  { value: 'disability', label: 'Disability Insurance', description: 'Short and long-term disability coverage' }
];

export const COMPANY_SIZE_OPTIONS: { value: CompanySize; label: string }[] = [
  { value: '1-10', label: '1-10 employees' },
  { value: '11-50', label: '11-50 employees' },
  { value: '51-100', label: '51-100 employees' },
  { value: '101-500', label: '101-500 employees' },
  { value: '500+', label: '500+ employees' }
];