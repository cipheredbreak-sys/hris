# Employer PRD

## Overview
Employers must create a profile at login, define benefits needs, and distribute a unique link to employees. They can monitor census submission status with a due date set by the broker.

## User Stories
1. As an employer, I want to be required to create a company profile at first login so the system has my organization info.  
2. As an employer, I want to specify the types of benefits I want (life, health, disability, vision, dental).  
3. As an employer, I want to send a unique link to my employees so they can complete their census.  
4. As an employer, I want to see the census submission status for all employees so I can track progress.  
5. As an employer, I want to see the due date to ensure I can follow up before it expires.

## Requirements
- On first login, employer sees **modal requiring profile creation** with fields:  
  - Name, phone, email, contact person (HR/owner), company size  
  - Benefits checklist: life, health, disability, vision, dental  
- Upon profile creation → generate **unique link** for employees.  
- Employer can copy/send link via email.  
- Employer dashboard shows:  
  - Employee census statuses (submitted, in-progress, not started)  
  - Census due date (set by broker)  

## Acceptance Criteria
- Employer cannot bypass profile creation modal.  
- Employer profile must include company info + benefits selection.  
- System generates and stores unique employee link.  
- Dashboard displays census status table + due date.