import { Employee, Dependent, EmploymentStatus, EmploymentType, DependentRelationship } from '../types/employee';

export const mockEmployees: Employee[] = [
  {
    id: 'emp-001',
    employeeId: 'TS-2024-001',
    firstName: 'Sarah',
    lastName: 'Williams',
    displayName: 'Sarah Williams',
    contactInfo: {
      email: 'sarah.williams@techstartup.io',
      phone: '(415) 892-7341',
      mobile: '(415) 203-8765',
      address: {
        street: '1847 Grove Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94117'
      }
    },
    emergencyContacts: [
      {
        id: 'ec-001',
        name: 'Robert Williams',
        relationship: 'Spouse',
        phone: '(415) 892-7342',
        email: 'robert.williams@gmail.com',
        isPrimary: true
      }
    ],
    jobTitle: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    managerId: 'emp-005',
    managerName: 'David Chen',
    employmentStatus: EmploymentStatus.ACTIVE,
    employmentType: EmploymentType.FULL_TIME,
    hireDate: '2023-01-16',
    salary: 145000,
    salaryFrequency: 'annual',
    benefitElections: ['medical-premium', 'dental-standard', 'vision-standard'],
    dependents: [
      {
        id: 'dep-001',
        firstName: 'Emma',
        lastName: 'Williams',
        dateOfBirth: '2019-08-15',
        relationship: DependentRelationship.CHILD,
        isEligibleForBenefits: true,
        benefitElections: ['medical-premium', 'dental-standard'],
        documents: [],
        createdAt: '2023-01-20T10:00:00Z',
        updatedAt: '2023-01-20T10:00:00Z'
      }
    ],
    createdAt: '2023-01-16T09:00:00Z',
    updatedAt: '2024-08-15T14:30:00Z',
    createdBy: 'hr-system'
  },
  {
    id: 'emp-002',
    employeeId: 'TS-2024-002',
    firstName: 'Marcus',
    lastName: 'Rodriguez',
    displayName: 'Marcus Rodriguez',
    contactInfo: {
      email: 'marcus.rodriguez@techstartup.io',
      phone: '(512) 647-3298',
      address: {
        street: '2156 Riverside Drive',
        city: 'Austin',
        state: 'TX',
        zipCode: '78704'
      }
    },
    emergencyContacts: [
      {
        id: 'ec-002',
        name: 'Elena Rodriguez',
        relationship: 'Spouse',
        phone: '(512) 647-3299',
        email: 'elena.rodriguez@gmail.com',
        isPrimary: true
      }
    ],
    jobTitle: 'Product Manager',
    department: 'Product',
    location: 'Austin, TX',
    managerId: 'emp-004',
    managerName: 'David Thompson',
    employmentStatus: EmploymentStatus.ACTIVE,
    employmentType: EmploymentType.FULL_TIME,
    hireDate: '2023-03-20',
    salary: 128000,
    salaryFrequency: 'annual',
    benefitElections: ['medical-standard', 'dental-premium', 'vision-standard'],
    dependents: [],
    createdAt: '2023-03-20T09:00:00Z',
    updatedAt: '2024-08-20T11:15:00Z',
    createdBy: 'hr-system'
  },
  {
    id: 'emp-003',
    employeeId: 'TS-2024-003',
    firstName: 'Jessica',
    lastName: 'Chen',
    displayName: 'Jessica Chen',
    contactInfo: {
      email: 'jessica.chen@techstartup.io',
      phone: '(206) 784-5921',
      mobile: '(206) 345-7892',
      address: {
        street: '3442 15th Avenue NE',
        city: 'Seattle',
        state: 'WA',
        zipCode: '98105'
      }
    },
    emergencyContacts: [
      {
        id: 'ec-003',
        name: 'Michael Chen',
        relationship: 'Spouse',
        phone: '(206) 784-5922',
        email: 'michael.chen@gmail.com',
        isPrimary: true
      }
    ],
    jobTitle: 'Lead UX Designer',
    department: 'Design',
    location: 'Seattle, WA',
    managerId: 'emp-004',
    managerName: 'David Thompson',
    employmentStatus: EmploymentStatus.ACTIVE,
    employmentType: EmploymentType.FULL_TIME,
    hireDate: '2022-09-12',
    salary: 118000,
    salaryFrequency: 'annual',
    benefitElections: ['medical-premium', 'dental-premium', 'vision-standard'],
    dependents: [
      {
        id: 'dep-002',
        firstName: 'Michael',
        lastName: 'Chen',
        dateOfBirth: '1988-11-07',
        relationship: DependentRelationship.SPOUSE,
        isEligibleForBenefits: true,
        benefitElections: ['medical-premium', 'dental-premium'],
        documents: [],
        createdAt: '2022-09-15T10:00:00Z',
        updatedAt: '2022-09-15T10:00:00Z'
      },
      {
        id: 'dep-003',
        firstName: 'Sophie',
        lastName: 'Chen',
        dateOfBirth: '2020-04-22',
        relationship: DependentRelationship.CHILD,
        isEligibleForBenefits: true,
        benefitElections: ['medical-premium', 'dental-premium'],
        documents: [],
        createdAt: '2022-09-15T10:00:00Z',
        updatedAt: '2022-09-15T10:00:00Z'
      }
    ],
    createdAt: '2022-09-12T09:00:00Z',
    updatedAt: '2024-07-22T16:45:00Z',
    createdBy: 'hr-system'
  },
  {
    id: 'emp-004',
    employeeId: 'TS-2024-004',
    firstName: 'David',
    lastName: 'Thompson',
    displayName: 'David Thompson',
    contactInfo: {
      email: 'david.thompson@techstartup.io',
      phone: '(415) 892-7300',
      mobile: '(415) 567-8901',
      address: {
        street: '2789 California Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94115'
      }
    },
    emergencyContacts: [
      {
        id: 'ec-004',
        name: 'Amanda Thompson',
        relationship: 'Spouse',
        phone: '(415) 892-7301',
        email: 'amanda.thompson@gmail.com',
        isPrimary: true
      }
    ],
    jobTitle: 'Chief Executive Officer',
    department: 'Executive',
    location: 'San Francisco, CA',
    employmentStatus: EmploymentStatus.ACTIVE,
    employmentType: EmploymentType.FULL_TIME,
    hireDate: '2022-01-10',
    salary: 275000,
    salaryFrequency: 'annual',
    benefitElections: ['medical-executive', 'dental-premium', 'vision-premium'],
    dependents: [],
    createdAt: '2022-01-10T09:00:00Z',
    updatedAt: '2024-08-25T09:30:00Z',
    createdBy: 'board-resolution'
  },
  {
    id: 'emp-005',
    employeeId: 'TS-2024-005',
    firstName: 'Kevin',
    lastName: 'Park',
    displayName: 'Kevin Park',
    contactInfo: {
      email: 'kevin.park@techstartup.io',
      phone: '(415) 892-7310',
      mobile: '(415) 234-5678',
      address: {
        street: '1543 Irving Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94122'
      }
    },
    emergencyContacts: [
      {
        id: 'ec-005',
        name: 'Grace Park',
        relationship: 'Spouse',
        phone: '(415) 892-7311',
        email: 'grace.park@gmail.com',
        isPrimary: true
      }
    ],
    jobTitle: 'Engineering Manager',
    department: 'Engineering',
    location: 'San Francisco, CA',
    managerId: 'emp-004',
    managerName: 'David Thompson',
    employmentStatus: EmploymentStatus.ACTIVE,
    employmentType: EmploymentType.FULL_TIME,
    hireDate: '2022-06-13',
    salary: 175000,
    salaryFrequency: 'annual',
    benefitElections: ['medical-premium', 'dental-premium', 'vision-premium'],
    dependents: [
      {
        id: 'dep-004',
        firstName: 'Grace',
        lastName: 'Park',
        dateOfBirth: '1990-07-18',
        relationship: DependentRelationship.SPOUSE,
        isEligibleForBenefits: true,
        benefitElections: ['medical-premium', 'dental-premium'],
        documents: [],
        createdAt: '2022-06-15T10:00:00Z',
        updatedAt: '2022-06-15T10:00:00Z'
      },
      {
        id: 'dep-005',
        firstName: 'Ethan',
        lastName: 'Park',
        dateOfBirth: '2021-03-12',
        relationship: DependentRelationship.CHILD,
        isEligibleForBenefits: true,
        benefitElections: ['medical-premium', 'dental-premium'],
        documents: [],
        createdAt: '2022-06-15T10:00:00Z',
        updatedAt: '2022-06-15T10:00:00Z'
      }
    ],
    createdAt: '2022-06-13T09:00:00Z',
    updatedAt: '2024-08-10T12:00:00Z',
    createdBy: 'hr-system'
  },
  {
    id: 'emp-006',
    employeeId: 'TS-2024-006',
    firstName: 'Lisa',
    lastName: 'Martinez',
    displayName: 'Lisa Martinez',
    contactInfo: {
      email: 'lisa.martinez@techstartup.io',
      phone: '(415) 892-7320',
      mobile: '(415) 678-9012',
      address: {
        street: '927 Valencia Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94110'
      }
    },
    emergencyContacts: [
      {
        id: 'ec-006',
        name: 'Carlos Martinez',
        relationship: 'Brother',
        phone: '(415) 892-7321',
        email: 'carlos.martinez@gmail.com',
        isPrimary: true
      }
    ],
    jobTitle: 'HR Director',
    department: 'Human Resources',
    location: 'San Francisco, CA',
    managerId: 'emp-004',
    managerName: 'David Thompson',
    employmentStatus: EmploymentStatus.ACTIVE,
    employmentType: EmploymentType.FULL_TIME,
    hireDate: '2022-11-07',
    salary: 135000,
    salaryFrequency: 'annual',
    benefitElections: ['medical-premium', 'dental-standard', 'vision-standard'],
    dependents: [],
    createdAt: '2022-11-07T09:00:00Z',
    updatedAt: '2024-08-28T08:00:00Z',
    createdBy: 'hr-system'
  },
  {
    id: 'emp-007',
    employeeId: 'TS-2024-007',
    firstName: 'Rachel',
    lastName: 'Kim',
    displayName: 'Rachel Kim',
    contactInfo: {
      email: 'rachel.kim@techstartup.io',
      phone: '(415) 892-7330',
      address: {
        street: '1245 Market Street, Apt 12B',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94103'
      }
    },
    emergencyContacts: [
      {
        id: 'ec-007',
        name: 'James Kim',
        relationship: 'Father',
        phone: '(510) 245-7890',
        isPrimary: true
      }
    ],
    jobTitle: 'Marketing Manager',
    department: 'Marketing',
    location: 'San Francisco, CA',
    managerId: 'emp-004',
    managerName: 'David Thompson',
    employmentStatus: EmploymentStatus.ACTIVE,
    employmentType: EmploymentType.FULL_TIME,
    hireDate: '2023-05-22',
    salary: 98000,
    salaryFrequency: 'annual',
    benefitElections: ['medical-standard', 'dental-standard'],
    dependents: [],
    createdAt: '2023-05-22T09:00:00Z',
    updatedAt: '2024-08-12T14:22:00Z',
    createdBy: 'hr-system'
  },
  {
    id: 'emp-008',
    employeeId: 'TS-2024-008',
    firstName: 'Alex',
    lastName: 'Johnson',
    displayName: 'Alex Johnson',
    contactInfo: {
      email: 'alex.johnson@techstartup.io',
      phone: '(415) 892-7340',
      mobile: '(415) 789-0123',
      address: {
        street: '567 Folsom Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105'
      }
    },
    emergencyContacts: [
      {
        id: 'ec-008',
        name: 'Taylor Johnson',
        relationship: 'Sibling',
        phone: '(415) 555-9876',
        email: 'taylor.johnson@gmail.com',
        isPrimary: true
      }
    ],
    jobTitle: 'Software Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    managerId: 'emp-005',
    managerName: 'Kevin Park',
    employmentStatus: EmploymentStatus.ACTIVE,
    employmentType: EmploymentType.FULL_TIME,
    hireDate: '2024-02-05',
    salary: 125000,
    salaryFrequency: 'annual',
    benefitElections: ['medical-standard', 'dental-standard', 'vision-standard'],
    dependents: [],
    createdAt: '2024-02-05T09:00:00Z',
    updatedAt: '2024-08-15T10:45:00Z',
    createdBy: 'hr-system'
  }
];

// Departments and locations for TechStartup Inc
export const mockDepartments = [
  'Executive',
  'Engineering',
  'Product', 
  'Design',
  'Marketing',
  'Human Resources',
  'Finance',
  'Operations'
];

export const mockLocations = [
  'San Francisco, CA',
  'Austin, TX',
  'Seattle, WA',
  'Remote'
];

// Helper function to get employee by ID
export const getEmployeeById = (id: string): Employee | undefined => {
  return mockEmployees.find(emp => emp.id === id);
};

// Helper function to get employees by department
export const getEmployeesByDepartment = (department: string): Employee[] => {
  return mockEmployees.filter(emp => emp.department === department);
};

// Helper function to get employees with dependents
export const getEmployeesWithDependents = (): Employee[] => {
  return mockEmployees.filter(emp => emp.dependents.length > 0);
};