import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';

const TermsAndPrivacy = ({ formData, errors, onChange }) => {
  const handleCheckboxChange = (field) => (e) => {
    onChange(field, e?.target?.checked);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-heading font-semibold text-foreground">Terms & Privacy</h3>
      <div className="space-y-4">
        <Checkbox
          label={
            <span className="text-sm">
              I agree to the{' '}
              <a href="#" className="text-primary hover:underline font-medium">
                Terms of Service
              </a>
            </span>
          }
          checked={formData?.agreeToTerms}
          onChange={handleCheckboxChange('agreeToTerms')}
          error={errors?.agreeToTerms}
          required
        />
        
        <Checkbox
          label={
            <span className="text-sm">
              I agree to the{' '}
              <a href="#" className="text-primary hover:underline font-medium">
                Privacy Policy
              </a>
            </span>
          }
          checked={formData?.agreeToPrivacy}
          onChange={handleCheckboxChange('agreeToPrivacy')}
          error={errors?.agreeToPrivacy}
          required
        />
        
        <Checkbox
          label={
            <span className="text-sm">
              I would like to receive educational updates and newsletters
            </span>
          }
          checked={formData?.subscribeToUpdates}
          onChange={handleCheckboxChange('subscribeToUpdates')}
        />
      </div>
    </div>
  );
};

export default TermsAndPrivacy;