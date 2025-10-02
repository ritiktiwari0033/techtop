import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFilterChange, isOpen, onToggle }) => {
  const [expandedSections, setExpandedSections] = useState({
    subjects: true,
    gradeLevel: true,
    status: true,
    urgency: true,
    sortBy: true
  });

  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 
    'English', 'History', 'Geography', 'Computer Science'
  ];

  const gradeLevels = [
    'Grade 1-5', 'Grade 6-8', 'Grade 9-10', 'Grade 11-12', 'College', 'Graduate'
  ];

  const statusOptions = [
    { value: 'unanswered', label: 'Unanswered', count: 45 },
    { value: 'answered', label: 'Answered', count: 128 },
    { value: 'solved', label: 'Solved', count: 89 }
  ];

  const urgencyOptions = [
    { value: 'high', label: 'High Priority', color: 'text-error' },
    { value: 'medium', label: 'Medium Priority', color: 'text-warning' },
    { value: 'low', label: 'Low Priority', color: 'text-success' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'unanswered', label: 'Unanswered First' },
    { value: 'highScore', label: 'Highest Scored' }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleSubjectChange = (subject, checked) => {
    const newSubjects = checked 
      ? [...filters?.subjects, subject]
      : filters?.subjects?.filter(s => s !== subject);
    onFilterChange({ ...filters, subjects: newSubjects });
  };

  const handleGradeLevelChange = (grade, checked) => {
    const newGrades = checked 
      ? [...filters?.gradeLevel, grade]
      : filters?.gradeLevel?.filter(g => g !== grade);
    onFilterChange({ ...filters, gradeLevel: newGrades });
  };

  const handleStatusChange = (status, checked) => {
    const newStatus = checked 
      ? [...filters?.status, status]
      : filters?.status?.filter(s => s !== status);
    onFilterChange({ ...filters, status: newStatus });
  };

  const handleUrgencyChange = (urgency, checked) => {
    const newUrgency = checked 
      ? [...filters?.urgency, urgency]
      : filters?.urgency?.filter(u => u !== urgency);
    onFilterChange({ ...filters, urgency: newUrgency });
  };

  const clearAllFilters = () => {
    onFilterChange({
      subjects: [],
      gradeLevel: [],
      status: [],
      urgency: [],
      sortBy: 'recent'
    });
  };

  const getActiveFilterCount = () => {
    return filters?.subjects?.length + filters?.gradeLevel?.length + 
           filters?.status?.length + filters?.urgency?.length;
  };

  const FilterSection = ({ title, isExpanded, onToggle, children }) => (
    <div className="border-b border-border last:border-b-0">
      <Button
        variant="ghost"
        onClick={onToggle}
        className="w-full justify-between p-4 hover:bg-muted/50"
      >
        <span className="font-medium text-foreground">{title}</span>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
        />
      </Button>
      {isExpanded && (
        <div className="px-4 pb-4">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Filter Panel */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-full lg:h-auto w-80 lg:w-full
        bg-card border-r lg:border-r-0 lg:border border-border
        transform transition-transform duration-300 z-50 lg:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:rounded-lg overflow-y-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border lg:border-b-0">
          <div className="flex items-center space-x-2">
            <h2 className="font-heading font-semibold text-foreground">Filters</h2>
            {getActiveFilterCount() > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Clear all
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="lg:hidden"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Filter Sections */}
        <div className="divide-y divide-border">
          {/* Sort By */}
          <FilterSection
            title="Sort By"
            isExpanded={expandedSections?.sortBy}
            onToggle={() => toggleSection('sortBy')}
          >
            <div className="space-y-2">
              {sortOptions?.map((option) => (
                <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="sortBy"
                    value={option?.value}
                    checked={filters?.sortBy === option?.value}
                    onChange={(e) => onFilterChange({ ...filters, sortBy: e?.target?.value })}
                    className="w-4 h-4 text-primary border-border focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Status */}
          <FilterSection
            title="Question Status"
            isExpanded={expandedSections?.status}
            onToggle={() => toggleSection('status')}
          >
            <div className="space-y-2">
              {statusOptions?.map((option) => (
                <div key={option?.value} className="flex items-center justify-between">
                  <Checkbox
                    label={option?.label}
                    checked={filters?.status?.includes(option?.value)}
                    onChange={(e) => handleStatusChange(option?.value, e?.target?.checked)}
                  />
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                    {option?.count}
                  </span>
                </div>
              ))}
            </div>
          </FilterSection>

          {/* Urgency */}
          <FilterSection
            title="Priority Level"
            isExpanded={expandedSections?.urgency}
            onToggle={() => toggleSection('urgency')}
          >
            <div className="space-y-2">
              {urgencyOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={filters?.urgency?.includes(option?.value)}
                  onChange={(e) => handleUrgencyChange(option?.value, e?.target?.checked)}
                  className={option?.color}
                />
              ))}
            </div>
          </FilterSection>

          {/* Subjects */}
          <FilterSection
            title="Subjects"
            isExpanded={expandedSections?.subjects}
            onToggle={() => toggleSection('subjects')}
          >
            <div className="space-y-2">
              {subjects?.map((subject) => (
                <Checkbox
                  key={subject}
                  label={subject}
                  checked={filters?.subjects?.includes(subject)}
                  onChange={(e) => handleSubjectChange(subject, e?.target?.checked)}
                />
              ))}
            </div>
          </FilterSection>

          {/* Grade Level */}
          <FilterSection
            title="Grade Level"
            isExpanded={expandedSections?.gradeLevel}
            onToggle={() => toggleSection('gradeLevel')}
          >
            <div className="space-y-2">
              {gradeLevels?.map((grade) => (
                <Checkbox
                  key={grade}
                  label={grade}
                  checked={filters?.gradeLevel?.includes(grade)}
                  onChange={(e) => handleGradeLevelChange(grade, e?.target?.checked)}
                />
              ))}
            </div>
          </FilterSection>
        </div>

        {/* Apply Button (Mobile) */}
        <div className="p-4 border-t border-border lg:hidden">
          <Button
            variant="default"
            fullWidth
            onClick={onToggle}
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;