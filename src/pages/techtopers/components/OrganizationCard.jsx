import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const OrganizationCard = ({ organization, onViewProfile, onFollow, onMessage }) => {
  const getTypeIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'university': return 'School';
      case 'training institute': return 'Monitor';
      case 'educational platform': return 'Globe';
      default: return 'Building';
    }
  };

  const getTypeBadgeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'university': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'training institute': return 'bg-green-100 text-green-800 border-green-200';
      case 'educational platform': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getScoreChangeColor = (change) => {
    return change?.startsWith('+') ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation-2 transition-all duration-200 hover:border-primary/20">
      <div className="flex items-start space-x-4">
        {/* Rank Badge */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-lg">
            #{organization?.rank}
          </div>
        </div>

        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted border-2 border-border">
            <Image 
              src={organization?.avatar} 
              alt={organization?.name}
              className="w-full h-full object-cover"
            />
          </div>
          {organization?.verified && (
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-background">
              <Icon name="Check" size={14} color="white" />
            </div>
          )}
        </div>
        
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="font-heading font-bold text-foreground text-lg truncate">
                  {organization?.name}
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getTypeBadgeColor(organization?.type)}`}>
                  <Icon name={getTypeIcon(organization?.type)} size={12} className="inline mr-1" />
                  {organization?.type}
                </span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                {organization?.specialization}
              </p>
              
              {/* Stats Row */}
              <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-3">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-accent fill-current" />
                  <span className="font-semibold text-foreground">{organization?.score?.toLocaleString()}</span>
                  <span className={`ml-1 font-medium ${getScoreChangeColor(organization?.scoreChange)}`}>
                    {organization?.scoreChange}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={14} />
                  <span>{organization?.followers?.toLocaleString()} followers</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MessageCircle" size={14} />
                  <span>{organization?.answeredQuestions} answered</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={14} />
                  <span>{organization?.region}</span>
                </div>
              </div>

              {/* Achievements */}
              {organization?.achievements && organization?.achievements?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {organization?.achievements?.slice(0, 3)?.map((achievement, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md border border-accent/20"
                    >
                      <Icon name="Award" size={10} className="inline mr-1" />
                      {achievement}
                    </span>
                  ))}
                  {organization?.achievements?.length > 3 && (
                    <span className="text-xs text-muted-foreground px-2 py-1">
                      +{organization?.achievements?.length - 3} more
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onViewProfile?.(organization?.id, 'organization')}
              className="flex items-center space-x-2"
            >
              <Icon name="Eye" size={16} />
              <span>View Profile</span>
            </Button>
            <Button
              size="sm"
              onClick={() => onFollow?.(organization?.id, 'organization')}
              className="flex items-center space-x-2"
            >
              <Icon name={organization?.isFollowing ? "UserCheck" : "UserPlus"} size={16} />
              <span>{organization?.isFollowing ? 'Following' : 'Follow'}</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onMessage?.(organization?.id, 'organization')}
              className="flex items-center space-x-2"
            >
              <Icon name="MessageSquare" size={16} />
              <span>Message</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationCard;