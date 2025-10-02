import React from 'react';

const NotificationSkeleton = ({ count = 3 }) => {
  return (
    <div className="space-y-1">
      {Array.from({ length: count })?.map((_, index) => (
        <div
          key={index}
          className="p-4 bg-card border border-border rounded-lg animate-pulse"
        >
          <div className="flex items-start space-x-3">
            {/* Checkbox skeleton */}
            <div className="flex-shrink-0 pt-1">
              <div className="h-4 w-4 bg-muted rounded"></div>
            </div>

            {/* Icon skeleton */}
            <div className="flex-shrink-0 pt-1">
              <div className="h-5 w-5 bg-muted rounded"></div>
            </div>

            {/* Avatar skeleton */}
            <div className="flex-shrink-0">
              <div className="h-10 w-10 bg-muted rounded-full"></div>
            </div>

            {/* Content skeleton */}
            <div className="flex-1 min-w-0 space-y-2">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-full"></div>
              <div className="h-3 bg-muted rounded w-1/2"></div>
              
              <div className="flex items-center justify-between mt-3">
                <div className="h-3 bg-muted rounded w-20"></div>
                <div className="h-2 w-2 bg-muted rounded-full"></div>
              </div>
            </div>

            {/* Actions skeleton */}
            <div className="flex-shrink-0">
              <div className="h-6 w-6 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotificationSkeleton;