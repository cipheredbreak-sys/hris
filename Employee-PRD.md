# Employee PRD

## Overview
The employee portal should provide a streamlined onboarding experience focused on completing census data. Insurance preference selection and activity feeds are removed. Employees are guided via a welcome modal and tracked with a due date.

## User Stories
1. As an employee, I want to be greeted with a welcome modal when I log in so that I know how to get started.  
2. As an employee, I want a button in the welcome modal that takes me directly to the census form so I don't get lost.  
3. As an employee, I want to complete my census data so my employer can see my status.  
4. As an employee, I want my employer to receive my status update when I submit my census so they know I'm done.  
5. As an employee, I want a due date displayed so I know when I must submit my census.

## Requirements
- Remove **Insurance Preferences** from employee view.  
- Remove **Profile & Census** menu item.  
- Remove **My Recent Activity** section.  
- Add **Welcome Modal** on first login with:  
  - Greeting text  
  - Button → "Complete Census" → directs to census form view  
- Census form submission updates **status** (submitted / in-progress / not started).  
- Status automatically sent to employer dashboard.  
- Due date (set by broker) displayed on employee portal.

## Acceptance Criteria
- Employee logs in → sees modal → clicks → directed to census form.  
- Employee cannot edit insurance preferences.  
- Employer sees employee's updated status upon census submission.  
- Employee sees due date prominently.

## Implementation Status
- [x] Welcome Modal Component
- [x] Employee Census Form
- [x] Remove Insurance Preferences
- [x] Remove Profile & Census menu
- [x] Remove My Recent Activity section
- [x] Census Status Tracking
- [x] Due Date Display
- [x] Employer Status Updates

## Implementation Details

### Completed Features

1. **Welcome Modal** (`/src/components/employees/WelcomeModal.tsx`)
   - Appears on first login for employees who haven't completed census
   - Shows greeting, due date, and direct "Complete Census" button
   - Can be dismissed with "Skip for Now"
   - Won't show again in the same session once dismissed

2. **Employee Census Form** (`/src/components/employees/EmployeeCensusForm.tsx`)
   - Multi-step wizard (Personal Info → Dependents → Emergency Contacts → Review)
   - Auto-saves draft every 30 seconds
   - Status tracking (not_started, in_progress, submitted)
   - Comprehensive form validation
   - Data stored in localStorage for demo purposes

3. **Simplified Employee Dashboard** (Updated `RoleBasedDashboard.tsx`)
   - **REMOVED**: Insurance preferences selection
   - **REMOVED**: "My Recent Activity" section  
   - **REMOVED**: Complex profile management
   - **ADDED**: Welcome modal integration
   - **ADDED**: Census status tracking with visual indicators
   - **ADDED**: Due date alerts and countdown
   - **ADDED**: Simplified 3-card layout focusing on census completion

4. **Updated Navigation** (Updated `RoleBasedNavigation.tsx`)
   - **REMOVED**: "My Profile" menu item
   - **REMOVED**: "My Benefits" menu item
   - **ADDED**: "Complete Census" menu item (direct link to census form)

5. **New Route** (Updated `App.tsx`)
   - Added `/census` route protected by employee role
   - Redirects employees to census form when needed

### Technical Implementation

- **State Management**: Census data stored in localStorage with unique user keys
- **Status Tracking**: Three states (not_started, in_progress, submitted) with visual feedback
- **Auto-save**: Draft data saved every 30 seconds during form completion  
- **Session Management**: Welcome modal controlled by sessionStorage to prevent re-showing
- **Role-based Access**: Census route restricted to employee role only
- **Responsive Design**: All components work on mobile and desktop

### Data Flow

1. **Employee Login** → Check census status → Show welcome modal if not started
2. **Welcome Modal** → "Complete Census" → Navigate to `/census` 
3. **Census Form** → Auto-save → Submit → Update status to "submitted"
4. **Dashboard** → Shows updated status and completion information
5. **Employer View** → Can see employee census submissions in Employee Census component

## Testing Instructions

1. **Login as Employee**: Use `alex.johnson@techstartup.io` / `demo123`
2. **First Login**: Should see welcome modal with census completion prompt
3. **Complete Census**: Click "Complete Census" to access multi-step form
4. **Status Updates**: Dashboard should reflect census completion status
5. **Employer View**: Login as employer to see census data in employee list