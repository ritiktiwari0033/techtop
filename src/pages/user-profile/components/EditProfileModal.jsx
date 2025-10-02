import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const EditProfileModal = ({ user, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    title: user?.title || '',
    bio: user?.bio || '',
    location: user?.location || '',
    phone: user?.phone || '',
    website: user?.socialLinks?.website || '',
    linkedin: user?.socialLinks?.linkedin || '',
    twitter: user?.socialLinks?.twitter || '',
    github: user?.socialLinks?.github || '',
    skills: user?.skills?.join(', ') || '',
    subjects: user?.subjects?.join(', ') || '',
    isPublicProfile: user?.isPublicProfile || false,
    allowMessages: user?.allowMessages || true,
    showEmail: user?.showEmail || false
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (formData?.name?.length > 100) {
      newErrors.name = 'Name must be less than 100 characters';
    }
    
    if (formData?.bio?.length > 500) {
      newErrors.bio = 'Bio must be less than 500 characters';
    }
    
    if (formData?.phone && !/^\+?[\d\s\-\(\)]+$/?.test(formData?.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    const urlPattern = /^https?:\/\/.+/;
    if (formData?.website && !urlPattern?.test(formData?.website)) {
      newErrors.website = 'Please enter a valid URL (starting with http:// or https://)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedUser = {
        ...user,
        ...formData,
        skills: formData?.skills ? formData?.skills?.split(',')?.map(s => s?.trim())?.filter(s => s) : [],
        subjects: formData?.subjects ? formData?.subjects?.split(',')?.map(s => s?.trim())?.filter(s => s) : [],
        socialLinks: {
          website: formData?.website,
          linkedin: formData?.linkedin,
          twitter: formData?.twitter,
          github: formData?.github
        }
      };
      
      onSave(updatedUser);
      onClose();
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-200 p-4">
      <div className="bg-card rounded-lg shadow-modal w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-semibold text-foreground">Edit Profile</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6 space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-lg font-heading font-medium text-foreground mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  name="name"
                  value={formData?.name}
                  onChange={handleInputChange}
                  error={errors?.name}
                  required
                />
                <Input
                  label="Professional Title"
                  name="title"
                  value={formData?.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Mathematics Teacher"
                />
              </div>
              
              <Input
                label="Bio"
                name="bio"
                value={formData?.bio}
                onChange={handleInputChange}
                error={errors?.bio}
                placeholder="Tell us about yourself..."
                className="mt-4"
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <Input
                  label="Location"
                  name="location"
                  value={formData?.location}
                  onChange={handleInputChange}
                  placeholder="City, Country"
                />
                <Input
                  label="Phone Number"
                  name="phone"
                  value={formData?.phone}
                  onChange={handleInputChange}
                  error={errors?.phone}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            {/* Professional Information */}
            <div>
              <h3 className="text-lg font-heading font-medium text-foreground mb-4">Professional Information</h3>
              <Input
                label="Skills"
                name="skills"
                value={formData?.skills}
                onChange={handleInputChange}
                placeholder="React, JavaScript, Teaching, etc. (comma separated)"
                description="Enter your skills separated by commas"
              />
              
              {user?.role === 'teacher' && (
                <Input
                  label="Teaching Subjects"
                  name="subjects"
                  value={formData?.subjects}
                  onChange={handleInputChange}
                  placeholder="Mathematics, Physics, etc. (comma separated)"
                  description="Enter subjects you teach separated by commas"
                  className="mt-4"
                />
              )}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-heading font-medium text-foreground mb-4">Social Links</h3>
              <div className="space-y-4">
                <Input
                  label="Website"
                  name="website"
                  value={formData?.website}
                  onChange={handleInputChange}
                  error={errors?.website}
                  placeholder="https://yourwebsite.com"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="LinkedIn"
                    name="linkedin"
                    value={formData?.linkedin}
                    onChange={handleInputChange}
                    placeholder="https://linkedin.com/in/username"
                  />
                  <Input
                    label="Twitter"
                    name="twitter"
                    value={formData?.twitter}
                    onChange={handleInputChange}
                    placeholder="https://twitter.com/username"
                  />
                </div>
                <Input
                  label="GitHub"
                  name="github"
                  value={formData?.github}
                  onChange={handleInputChange}
                  placeholder="https://github.com/username"
                />
              </div>
            </div>

            {/* Privacy Settings */}
            <div>
              <h3 className="text-lg font-heading font-medium text-foreground mb-4">Privacy Settings</h3>
              <div className="space-y-3">
                <Checkbox
                  label="Public Profile"
                  description="Allow anyone to view your profile"
                  checked={formData?.isPublicProfile}
                  onChange={(e) => handleInputChange({ target: { name: 'isPublicProfile', type: 'checkbox', checked: e?.target?.checked } })}
                />
                <Checkbox
                  label="Allow Messages"
                  description="Allow other users to send you messages"
                  checked={formData?.allowMessages}
                  onChange={(e) => handleInputChange({ target: { name: 'allowMessages', type: 'checkbox', checked: e?.target?.checked } })}
                />
                <Checkbox
                  label="Show Email"
                  description="Display your email address on your profile"
                  checked={formData?.showEmail}
                  onChange={(e) => handleInputChange({ target: { name: 'showEmail', type: 'checkbox', checked: e?.target?.checked } })}
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
            <Button variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" loading={isLoading}>
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
