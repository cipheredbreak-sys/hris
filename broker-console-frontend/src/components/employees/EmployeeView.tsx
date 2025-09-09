import React from 'react';
import { useRBAC } from '../../contexts/RBACContext';
import { SystemRole } from '../../types/rbac';
import { EmployeeDirectory } from './EmployeeDirectory';
import { EmployeeCensus } from './EmployeeCensus';

export const EmployeeView: React.FC = () => {
  const { hasAnyRole } = useRBAC();

  // Show census view for employer roles, directory for broker roles
  const shouldShowCensus = hasAnyRole([
    SystemRole.EMPLOYER_ADMIN, 
    SystemRole.EMPLOYER_HR
  ]);

  return shouldShowCensus ? <EmployeeCensus /> : <EmployeeDirectory />;
};

export default EmployeeView;