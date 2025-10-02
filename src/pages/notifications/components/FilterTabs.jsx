import React from 'react';
import { cn } from '../../../utils/cn';

const FilterTabs = ({ filterTypes, activeFilter, onFilterChange }) => {
  return (
    <div className="border-b border-border mb-6">
      <div className="flex flex-wrap gap-1 -mb-px">
        {filterTypes?.map((filter) => (
          <button
            key={filter?.key}
            onClick={() => onFilterChange?.(filter?.key)}
            className={cn(
              "px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
              activeFilter === filter?.key
                ? "border-primary text-primary" :"border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground"
            )}
          >
            <span className="flex items-center space-x-2">
              <span>{filter?.label}</span>
              {filter?.count > 0 && (
                <span className={cn(
                  "px-2 py-0.5 text-xs rounded-full",
                  activeFilter === filter?.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}>
                  {filter?.count}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterTabs;