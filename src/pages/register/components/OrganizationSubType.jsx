import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';

const OrganizationSubType = ({ selectedSubType, onSubTypeChange }) => {
  const subTypes = [
    { value: 'tuition_center', label: 'Tuition Center' },
    { value: 'school', label: 'School' },
    { value: 'college', label: 'College' }
  ];

  return (
    <div className="space-y-4">
      <h4 className="text-base font-heading font-medium text-foreground">Organization Type</h4>
      <div className="space-y-3">
        {subTypes?.map((subType) => (
          <Checkbox
            key={subType?.value}
            label={subType?.label}
            checked={selectedSubType === subType?.value}
            onChange={(e) => onSubTypeChange(e?.target?.checked ? subType?.value : '')}
            className="flex items-center"
          />
        ))}
      </div>
    </div>
  );
};

export default OrganizationSubType;