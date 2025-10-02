import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ filters, onFilterChange }) => {
  const subjectOptions = [
    { value: 'all', label: 'All Subjects' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'physics', label: 'Physics' },
    { value: 'chemistry', label: 'Chemistry' },
    { value: 'biology', label: 'Biology' },
    { value: 'english', label: 'English Literature' },
    { value: 'history', label: 'History' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'business', label: 'Business Studies' }
  ];

  const regionOptions = [
    { value: 'all', label: 'All Regions' },
    { value: 'north-america', label: 'North America' },
    { value: 'europe', label: 'Europe' },
    { value: 'asia', label: 'Asia' },
    { value: 'africa', label: 'Africa' },
    { value: 'oceania', label: 'Oceania' },
    { value: 'south-america', label: 'South America' },
    { value: 'global', label: 'Global' }
  ];

  const periodOptions = [
    { value: 'all-time', label: 'All Time' },
    { value: 'this-year', label: 'This Year' },
    { value: 'this-month', label: 'This Month' },
    { value: 'this-week', label: 'This Week' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    onFilterChange?.(newFilters);
  };

  const resetFilters = () => {
    onFilterChange?.({
      subject: 'all',
      region: 'all',
      period: 'all-time'
    });
  };

  const hasActiveFilters = filters?.subject !== 'all' || filters?.region !== 'all' || filters?.period !== 'all-time';

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="font-heading font-semibold text-foreground text-lg">
            Filter Rankings
          </h3>
        </div>
        {hasActiveFilters && (
          <Button 
            variant="outline" 
            size="sm"
            onClick={resetFilters}
            className="flex items-center space-x-2"
          >
            <Icon name="X" size={16} />
            <span>Reset</span>
          </Button>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Subject Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Subject Category
          </label>
          <Select
            value={filters?.subject}
            onChange={(value) => handleFilterChange('subject', value)}
            options={subjectOptions}
            placeholder="Select subject..."
          />
        </div>

        {/* Region Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Geographic Region
          </label>
          <Select
            value={filters?.region}
            onChange={(value) => handleFilterChange('region', value)}
            options={regionOptions}
            placeholder="Select region..."
          />
        </div>

        {/* Period Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Time Period
          </label>
          <Select
            value={filters?.period}
            onChange={(value) => handleFilterChange('period', value)}
            options={periodOptions}
            placeholder="Select period..."
          />
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            <div className="flex flex-wrap gap-2">
              {filters?.subject !== 'all' && (
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20 flex items-center space-x-1">
                  <span>{subjectOptions?.find(opt => opt?.value === filters?.subject)?.label}</span>
                  <button
                    onClick={() => handleFilterChange('subject', 'all')}
                    className="ml-1 hover:bg-primary/20 rounded-sm p-0.5"
                  >
                    <Icon name="X" size={10} />
                  </button>
                </span>
              )}
              {filters?.region !== 'all' && (
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20 flex items-center space-x-1">
                  <span>{regionOptions?.find(opt => opt?.value === filters?.region)?.label}</span>
                  <button
                    onClick={() => handleFilterChange('region', 'all')}
                    className="ml-1 hover:bg-primary/20 rounded-sm p-0.5"
                  >
                    <Icon name="X" size={10} />
                  </button>
                </span>
              )}
              {filters?.period !== 'all-time' && (
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20 flex items-center space-x-1">
                  <span>{periodOptions?.find(opt => opt?.value === filters?.period)?.label}</span>
                  <button
                    onClick={() => handleFilterChange('period', 'all-time')}
                    className="ml-1 hover:bg-primary/20 rounded-sm p-0.5"
                  >
                    <Icon name="X" size={10} />
                  </button>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;