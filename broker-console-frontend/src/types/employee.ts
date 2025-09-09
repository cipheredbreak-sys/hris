// Employee and Dependent Management Types

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country?: string;
}

export interface ContactInfo {
  phone?: string;
  mobile?: string;
  email: string;
  address: Address;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  isPrimary: boolean;
}

export interface Dependent {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  relationship: DependentRelationship;
  ssn?: string;
  address?: Address;
  isEligibleForBenefits: boolean;
  benefitElections?: string[]; // Array of benefit plan IDs
  documents?: DependentDocument[];
  createdAt: string;
  updatedAt: string;
}

export enum DependentRelationship {
  SPOUSE = 'spouse',
  CHILD = 'child',
  STEPCHILD = 'stepchild',
  ADOPTED_CHILD = 'adopted_child',
  DOMESTIC_PARTNER = 'domestic_partner',
  OTHER = 'other'
}

export interface DependentDocument {
  id: string;
  type: 'birth_certificate' | 'marriage_certificate' | 'adoption_papers' | 'other';
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
}

export interface Employee {
  id: string;
  employeeId: string; // Company employee ID
  firstName: string;
  lastName: string;
  displayName: string;
  avatar?: string;
  
  // Contact Information
  contactInfo: ContactInfo;
  emergencyContacts: EmergencyContact[];
  
  // Employment Details
  jobTitle: string;
  department: string;
  location: string;
  managerId?: string;
  managerName?: string;
  employmentStatus: EmploymentStatus;
  employmentType: EmploymentType;
  hireDate: string;
  terminationDate?: string;
  
  // Compensation (only visible to authorized roles)
  salary?: number;
  salaryFrequency?: 'hourly' | 'annual' | 'monthly';
  
  // Benefits
  benefitElections?: string[]; // Array of benefit plan IDs
  dependents: Dependent[];
  
  // System fields
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy?: string;
}

export enum EmploymentStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  TERMINATED = 'terminated',
  ON_LEAVE = 'on_leave',
  PENDING = 'pending'
}

export enum EmploymentType {
  FULL_TIME = 'full_time',
  PART_TIME = 'part_time',
  CONTRACT = 'contract',
  TEMPORARY = 'temporary',
  INTERN = 'intern'
}

// Search and Filter Types
export interface EmployeeFilters {
  searchQuery?: string;
  department?: string;
  location?: string;
  employmentStatus?: EmploymentStatus;
  employmentType?: EmploymentType;
  managerId?: string;
  hasActiveBenefits?: boolean;
  hasDependents?: boolean;
  hireDateFrom?: string;
  hireDateTo?: string;
}

export enum EmployeeSortField {
  FIRST_NAME = 'firstName',
  LAST_NAME = 'lastName', 
  EMPLOYEE_ID = 'employeeId',
  DEPARTMENT = 'department',
  JOB_TITLE = 'jobTitle',
  HIRE_DATE = 'hireDate',
  LOCATION = 'location'
}

export interface EmployeeSortConfig {
  field: EmployeeSortField;
  direction: 'asc' | 'desc';
}

export interface EmployeeSearchResult {
  employees: Employee[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Form Types for Creating/Editing
export interface CreateEmployeeRequest {
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  department: string;
  location: string;
  managerId?: string;
  employmentType: EmploymentType;
  hireDate: string;
  salary?: number;
  salaryFrequency?: 'hourly' | 'annual' | 'monthly';
  phone?: string;
  address: Address;
}

export interface CreateDependentRequest {
  employeeId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  relationship: DependentRelationship;
  ssn?: string;
}

export interface UpdateDependentRequest extends Partial<CreateDependentRequest> {
  id: string;
}

// API Response Types
export interface EmployeeResponse {
  employee: Employee;
  success: boolean;
  message?: string;
}

export interface EmployeesResponse {
  employees: Employee[];
  total: number;
  success: boolean;
  message?: string;
}

export interface DependentResponse {
  dependent: Dependent;
  success: boolean;
  message?: string;
}