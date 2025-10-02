import React from 'react';

const FeedSkeleton = ({ count = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count })?.map((_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-6 animate-pulse">
          {/* Header Skeleton */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-muted rounded-full"></div>
            <div className="flex-1">
              <div className="h-4 bg-muted rounded w-32 mb-2"></div>
              <div className="h-3 bg-muted rounded w-24"></div>
            </div>
          </div>

          {/* Content Skeleton */}
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-muted rounded w-full"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>

          {/* Media Skeleton */}
          <div className="h-48 bg-muted rounded-lg mb-4"></div>

          {/* Actions Skeleton */}
          <div className="flex items-center space-x-4">
            <div className="h-8 bg-muted rounded w-16"></div>
            <div className="h-8 bg-muted rounded w-20"></div>
            <div className="h-8 bg-muted rounded w-16"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeedSkeleton;