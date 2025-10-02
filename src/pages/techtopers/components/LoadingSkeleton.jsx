import React from 'react';

const LoadingSkeleton = ({ count = 5 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count })?.map((_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-6 animate-pulse">
          <div className="flex items-start space-x-4">
            {/* Rank Badge Skeleton */}
            <div className="w-12 h-12 rounded-full bg-muted flex-shrink-0"></div>
            
            {/* Avatar Skeleton */}
            <div className="w-16 h-16 rounded-lg bg-muted flex-shrink-0"></div>
            
            {/* Content Skeleton */}
            <div className="flex-1 space-y-3">
              <div className="flex items-center space-x-3">
                <div className="h-6 bg-muted rounded w-48"></div>
                <div className="h-6 bg-muted rounded-full w-20"></div>
              </div>
              
              <div className="h-4 bg-muted rounded w-72"></div>
              
              <div className="flex items-center space-x-6">
                <div className="h-4 bg-muted rounded w-16"></div>
                <div className="h-4 bg-muted rounded w-20"></div>
                <div className="h-4 bg-muted rounded w-18"></div>
                <div className="h-4 bg-muted rounded w-16"></div>
              </div>
              
              <div className="flex space-x-2">
                <div className="h-6 bg-muted rounded w-16"></div>
                <div className="h-6 bg-muted rounded w-16"></div>
                <div className="h-6 bg-muted rounded w-16"></div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="h-8 bg-muted rounded w-24"></div>
                <div className="h-8 bg-muted rounded w-20"></div>
                <div className="h-8 bg-muted rounded w-20"></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;