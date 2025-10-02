import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const QuestionModal = ({ isOpen, onClose, onSubmit, currentUser }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    subject: '',
    gradeLevel: '',
    urgency: 'medium',
    tags: '',
    image: null
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const subjectOptions = [
    { value: 'Mathematics', label: 'Mathematics' },
    { value: 'Physics', label: 'Physics' },
    { value: 'Chemistry', label: 'Chemistry' },
    { value: 'Biology', label: 'Biology' },
    { value: 'English', label: 'English' },
    { value: 'History', label: 'History' },
    { value: 'Geography', label: 'Geography' },
    { value: 'Computer Science', label: 'Computer Science' }
  ];

  const gradeLevelOptions = [
    { value: 'Grade 1-5', label: 'Grade 1-5' },
    { value: 'Grade 6-8', label: 'Grade 6-8' },
    { value: 'Grade 9-10', label: 'Grade 9-10' },
    { value: 'Grade 11-12', label: 'Grade 11-12' },
    { value: 'College', label: 'College' },
    { value: 'Graduate', label: 'Graduate' }
  ];

  const urgencyOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'high', label: 'High Priority' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleImageChange = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      if (file?.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors(prev => ({ ...prev, image: 'Image size must be less than 5MB' }));
        return;
      }
      
      setFormData(prev => ({ ...prev, image: file }));
      
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e?.target?.result);
      reader?.readAsDataURL(file);
      
      if (errors?.image) {
        setErrors(prev => ({ ...prev, image: '' }));
      }
    }
  };

  const removeImage = () => {
    setFormData(prev => ({ ...prev, image: null }));
    setImagePreview(null);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.title?.trim()) {
      newErrors.title = 'Question title is required';
    } else if (formData?.title?.length < 10) {
      newErrors.title = 'Title must be at least 10 characters long';
    }

    if (!formData?.content?.trim()) {
      newErrors.content = 'Question description is required';
    } else if (formData?.content?.length < 20) {
      newErrors.content = 'Description must be at least 20 characters long';
    }

    if (!formData?.subject) {
      newErrors.subject = 'Please select a subject';
    }

    if (!formData?.gradeLevel) {
      newErrors.gradeLevel = 'Please select a grade level';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const questionData = {
        ...formData,
        tags: formData?.tags?.split(',')?.map(tag => tag?.trim())?.filter(tag => tag),
        author: currentUser,
        timestamp: new Date()?.toISOString(),
        votes: 0,
        answerCount: 0,
        views: 0,
        id: Date.now() // Mock ID generation
      };

      await onSubmit(questionData);
      
      // Reset form
      setFormData({
        title: '',
        content: '',
        subject: '',
        gradeLevel: '',
        urgency: 'medium',
        tags: '',
        image: null
      });
      setImagePreview(null);
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Error submitting question:', error);
      setErrors({ submit: 'Failed to submit question. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Ask a Question
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <Input
            label="Question Title"
            type="text"
            placeholder="What's your question? Be specific and clear..."
            value={formData?.title}
            onChange={(e) => handleInputChange('title', e?.target?.value)}
            error={errors?.title}
            required
            description="Write a clear, specific title that summarizes your question"
          />

          {/* Subject and Grade Level */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Subject"
              placeholder="Select subject"
              options={subjectOptions}
              value={formData?.subject}
              onChange={(value) => handleInputChange('subject', value)}
              error={errors?.subject}
              required
            />
            <Select
              label="Grade Level"
              placeholder="Select grade level"
              options={gradeLevelOptions}
              value={formData?.gradeLevel}
              onChange={(value) => handleInputChange('gradeLevel', value)}
              error={errors?.gradeLevel}
              required
            />
          </div>

          {/* Priority */}
          <Select
            label="Priority Level"
            placeholder="Select priority"
            options={urgencyOptions}
            value={formData?.urgency}
            onChange={(value) => handleInputChange('urgency', value)}
            description="How urgent is this question?"
          />

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Question Description *
            </label>
            <textarea
              placeholder="Provide detailed information about your question. Include what you've tried, specific problems you're facing, and any relevant context..."
              value={formData?.content}
              onChange={(e) => handleInputChange('content', e?.target?.value)}
              rows={6}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
            />
            {errors?.content && (
              <p className="mt-1 text-sm text-error">{errors?.content}</p>
            )}
            <p className="mt-1 text-xs text-muted-foreground">
              Minimum 20 characters. Be as detailed as possible to get better answers.
            </p>
          </div>

          {/* Tags */}
          <Input
            label="Tags (Optional)"
            type="text"
            placeholder="algebra, equations, homework (separate with commas)"
            value={formData?.tags}
            onChange={(e) => handleInputChange('tags', e?.target?.value)}
            description="Add relevant tags to help others find your question"
          />

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Attach Image (Optional)
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-4">
              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={removeImage}
                    className="absolute top-2 right-2"
                  >
                    <Icon name="X" size={16} />
                  </Button>
                </div>
              ) : (
                <div className="text-center">
                  <Icon name="Upload" size={24} className="mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Upload an image to help explain your question
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="image-upload"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('image-upload')?.click()}
                  >
                    Choose Image
                  </Button>
                </div>
              )}
            </div>
            {errors?.image && (
              <p className="mt-1 text-sm text-error">{errors?.image}</p>
            )}
            <p className="mt-1 text-xs text-muted-foreground">
              Maximum file size: 5MB. Supported formats: JPG, PNG, GIF
            </p>
          </div>

          {/* Submit Error */}
          {errors?.submit && (
            <div className="p-3 bg-error/10 border border-error/20 rounded-md">
              <p className="text-sm text-error">{errors?.submit}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isSubmitting}
              iconName="Send"
              iconPosition="left"
            >
              {isSubmitting ? 'Posting...' : 'Post Question'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuestionModal;