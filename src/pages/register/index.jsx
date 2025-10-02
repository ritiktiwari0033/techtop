import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import UserTypeSelector from './components/UserTypeSelector';
import PersonalInfoForm from './components/PersonalInfoForm';
import PasswordForm from './components/PasswordForm';
import OrganizationSubType from './components/OrganizationSubType';
import TermsAndPrivacy from './components/TermsAndPrivacy';

const Register = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  
  const [formData, setFormData] = useState({
    userType: '',
    organizationSubType: '',
    fullName: '',
    email: '',
    phone: '',
    birthDate: '',
    address: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    agreeToPrivacy: false,
    subscribeToUpdates: false
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData?.userType) {
        newErrors.userType = 'Please select your role';
      }
      if (formData?.userType === 'organization' && !formData?.organizationSubType) {
        newErrors.organizationSubType = 'Please select organization type';
      }
    }

    if (step === 2) {
      if (!formData?.fullName?.trim()) {
        newErrors.fullName = 'Full name is required';
      }
      if (!formData?.email?.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      if (!formData?.phone?.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^\+?[\d\s\-\(\)]{10,}$/?.test(formData?.phone)) {
        newErrors.phone = 'Please enter a valid phone number';
      }
      if (!formData?.birthDate) {
        newErrors.birthDate = 'Date of birth is required';
      }
      if (!formData?.address?.trim()) {
        newErrors.address = 'Address is required';
      }
    }

    if (step === 3) {
      if (!formData?.password) {
        newErrors.password = 'Password is required';
      } else if (formData?.password?.length < 8) {
        newErrors.password = 'Password must be at least 8 characters long';
      }
      if (!formData?.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData?.password !== formData?.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    if (step === 4) {
      if (!formData?.agreeToTerms) {
        newErrors.agreeToTerms = 'You must agree to the Terms of Service';
      }
      if (!formData?.agreeToPrivacy) {
        newErrors.agreeToPrivacy = 'You must agree to the Privacy Policy';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateStep(4)) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Registration data:', formData);
      
      // Navigate to dashboard after successful registration
      navigate('/dashboard');
    } catch (error) {
      console.error('Registration failed:', error);
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    { number: 1, title: 'Role Selection', description: 'Choose your account type' },
    { number: 2, title: 'Personal Info', description: 'Basic information' },
    { number: 3, title: 'Security', description: 'Create password' },
    { number: 4, title: 'Terms', description: 'Agreement & finish' }
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <UserTypeSelector
              selectedType={formData?.userType}
              onTypeSelect={(type) => handleInputChange('userType', type)}
            />
            {formData?.userType === 'organization' && (
              <OrganizationSubType
                selectedSubType={formData?.organizationSubType}
                onSubTypeChange={(subType) => handleInputChange('organizationSubType', subType)}
              />
            )}
            {errors?.userType && (
              <p className="text-sm text-destructive">{errors?.userType}</p>
            )}
            {errors?.organizationSubType && (
              <p className="text-sm text-destructive">{errors?.organizationSubType}</p>
            )}
          </div>
        );
      case 2:
        return (
          <PersonalInfoForm
            formData={formData}
            errors={errors}
            onChange={handleInputChange}
          />
        );
      case 3:
        return (
          <PasswordForm
            formData={formData}
            errors={errors}
            onChange={handleInputChange}
          />
        );
      case 4:
        return (
          <TermsAndPrivacy
            formData={formData}
            errors={errors}
            onChange={handleInputChange}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Register - TechTop</title>
        <meta name="description" content="Join TechTop's educational community. Create your account to connect with teachers, students, and educational organizations." />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-card border-b border-border shadow-elevation-1">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="flex items-center justify-between h-16">
              <Link to="/dashboard" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="GraduationCap" size={20} color="white" />
                </div>
                <span className="text-xl font-heading font-semibold text-foreground">TechTop</span>
              </Link>
              
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">Already have an account?</span>
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 py-8 px-4 lg:px-6">
          <div className="max-w-2xl mx-auto">
            {/* Progress Steps */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                {steps?.map((step, index) => (
                  <div key={step?.number} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      currentStep >= step?.number
                        ? 'bg-primary border-primary text-primary-foreground'
                        : 'border-border text-muted-foreground'
                    }`}>
                      {currentStep > step?.number ? (
                        <Icon name="Check" size={16} />
                      ) : (
                        <span className="text-sm font-medium">{step?.number}</span>
                      )}
                    </div>
                    {index < steps?.length - 1 && (
                      <div className={`w-16 h-0.5 mx-2 ${
                        currentStep > step?.number ? 'bg-primary' : 'bg-border'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <h2 className="text-xl font-heading font-semibold text-foreground">
                  {steps?.[currentStep - 1]?.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {steps?.[currentStep - 1]?.description}
                </p>
              </div>
            </div>

            {/* Form Card */}
            <div className="bg-card rounded-lg border border-border shadow-elevation-2 p-6 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {renderStepContent()}

                {errors?.submit && (
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <p className="text-sm text-destructive">{errors?.submit}</p>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div>
                    {currentStep > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handlePrevious}
                        iconName="ChevronLeft"
                        iconPosition="left"
                      >
                        Previous
                      </Button>
                    )}
                  </div>
                  
                  <div>
                    {currentStep < 4 ? (
                      <Button
                        type="button"
                        onClick={handleNext}
                        iconName="ChevronRight"
                        iconPosition="right"
                      >
                        Next
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        loading={isLoading}
                        iconName="UserPlus"
                        iconPosition="left"
                      >
                        Create Account
                      </Button>
                    )}
                  </div>
                </div>
              </form>
            </div>

            {/* Additional Info */}
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground">
                By creating an account, you're joining a community of educators, learners, and educational institutions.
              </p>
              <div className="flex items-center justify-center space-x-6 mt-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} color="var(--color-success)" />
                  <span className="text-xs text-muted-foreground">Secure & Private</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} color="var(--color-success)" />
                  <span className="text-xs text-muted-foreground">Join 10,000+ Users</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={16} color="var(--color-success)" />
                  <span className="text-xs text-muted-foreground">Build Your Reputation</span>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-6">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">Help Center</a>
                <a href="#" className="hover:text-foreground transition-colors">Contact Support</a>
                <a href="#" className="hover:text-foreground transition-colors">Community Guidelines</a>
              </div>
              <div className="mt-4 md:mt-0">
                <p className="text-sm text-muted-foreground">
                  © {new Date()?.getFullYear()} TechTop. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Register;