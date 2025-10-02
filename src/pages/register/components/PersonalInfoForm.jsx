import React from 'react';
import Input from '../../../components/ui/Input';

const PersonalInfoForm = ({ formData, errors, onChange }) => {
  const handleInputChange = (field) => (e) => {
    onChange(field, e?.target?.value);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-heading font-semibold text-foreground">Personal Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          value={formData?.fullName}
          onChange={handleInputChange('fullName')}
          error={errors?.fullName}
          required
        />
        
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={formData?.email}
          onChange={handleInputChange('email')}
          error={errors?.email}
          required
        />
        
        <Input
          label="Phone Number"
          type="tel"
          placeholder="Enter your phone number"
          value={formData?.phone}
          onChange={handleInputChange('phone')}
          error={errors?.phone}
          required
        />
        
        <Input
          label="Date of Birth"
          type="date"
          value={formData?.birthDate}
          onChange={handleInputChange('birthDate')}
          error={errors?.birthDate}
          required
        />
      </div>
      <Input
        label="Address"
        type="text"
        placeholder="Enter your complete address"
        value={formData?.address}
        onChange={handleInputChange('address')}
        error={errors?.address}
        required
      />
    </div>
  );
};

export default PersonalInfoForm;