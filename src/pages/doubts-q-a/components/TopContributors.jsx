import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TopContributors = ({ contributors, currentUser }) => {
  const handleFollow = (contributorId) => {
    console.log('Follow contributor:', contributorId);
    // Handle follow logic here
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Top Contributors This Week
        </h2>
        <Link to="/leaderboard" className="text-primary hover:text-primary/80 text-sm font-medium">
          View All
        </Link>
      </div>
      <div className="space-y-4">
        {contributors?.map((contributor, index) => (
          <div key={contributor?.id} className="flex items-center space-x-4">
            {/* Rank */}
            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
              {index < 3 ? (
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  index === 0 ? 'bg-yellow-500 text-white' :
                  index === 1 ? 'bg-gray-400 text-white': 'bg-amber-600 text-white'
                }`}>
                  {index + 1}
                </div>
              ) : (
                <span className="text-sm font-medium text-muted-foreground">
                  {index + 1}
                </span>
              )}
            </div>

            {/* Avatar */}
            <Link to={`/user-profile/${contributor?.id}`} className="flex-shrink-0">
              <Image
                src={contributor?.avatar}
                alt={contributor?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
            </Link>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <Link 
                to={`/user-profile/${contributor?.id}`}
                className="font-medium text-foreground hover:text-primary transition-colors block truncate"
              >
                {contributor?.name}
              </Link>
              <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                <span className="capitalize">{contributor?.role}</span>
                <div className="flex items-center space-x-1">
                  <Icon name="Award" size={12} />
                  <span>{contributor?.weeklyScore} pts</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MessageCircle" size={12} />
                  <span>{contributor?.answersCount} answers</span>
                </div>
              </div>
            </div>

            {/* Follow Button */}
            {currentUser?.id !== contributor?.id && (
              <Button
                variant={contributor?.isFollowing ? "outline" : "default"}
                size="sm"
                onClick={() => handleFollow(contributor?.id)}
                className="flex-shrink-0"
              >
                {contributor?.isFollowing ? 'Following' : 'Follow'}
              </Button>
            )}
          </div>
        ))}
      </div>
      {/* Achievement Badges */}
      <div className="mt-6 pt-4 border-t border-border">
        <h3 className="text-sm font-medium text-foreground mb-3">Recent Achievements</h3>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-1 rounded-full text-xs">
            <Icon name="Trophy" size={12} />
            <span>Top Helper</span>
          </div>
          <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">
            <Icon name="Star" size={12} />
            <span>Quality Answers</span>
          </div>
          <div className="flex items-center space-x-1 bg-warning/10 text-warning px-2 py-1 rounded-full text-xs">
            <Icon name="Zap" size={12} />
            <span>Quick Responder</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopContributors;