import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TeacherCard = ({ teacher, onViewProfile, onFollow, onMessage }) => {
  const getScoreChangeColor = (change) => {
    return change?.startsWith('+') ? 'text-green-600' : 'text-red-600';
  };

  const getRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars?.push(<Icon key={i} name="Star" size={12} className="text-accent fill-current" />);
    }
    
    if (hasHalfStar) {
      stars?.push(<Icon key="half" name="Star" size={12} className="text-accent/50 fill-current" />);
    }
    
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(<Icon key={`empty-${i}`} name="Star" size={12} className="text-gray-300" />);
    }
    
    return stars;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation-2 transition-all duration-200 hover:border-primary/20">
      <div className="flex items-start space-x-4">
        {/* Rank Badge */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-lg">
            #{teacher?.rank}
          </div>
        </div>

        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-muted border-2 border-border">
            <Image 
              src={teacher?.avatar} 
              alt={teacher?.name}
              className="w-full h-full object-cover"
            />
          </div>
          {teacher?.verified && (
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
                  {teacher?.name}
                </h3>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
                  <Icon name="GraduationCap" size={12} className="inline mr-1" />
                  Teacher
                </span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                {teacher?.subject}
              </p>
              
              {teacher?.organization && (
                <p className="text-xs text-muted-foreground mb-3">
                  <Icon name="Building" size={12} className="inline mr-1" />
                  {teacher?.organization}
                </p>
              )}
              
              {/* Stats Row */}
              <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-3">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-accent fill-current" />
                  <span className="font-semibold text-foreground">{teacher?.score?.toLocaleString()}</span>
                  <span className={`ml-1 font-medium ${getScoreChangeColor(teacher?.scoreChange)}`}>
                    {teacher?.scoreChange}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={14} />
                  <span>{teacher?.followers?.toLocaleString()} followers</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MessageCircle" size={14} />
                  <span>{teacher?.answeredQuestions} answered</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={14} />
                  <span>{teacher?.region}</span>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-4">
                <div className="flex items-center space-x-2">
                  <span>Rating:</span>
                  <div className="flex items-center space-x-1">
                    {getRatingStars(teacher?.averageRating)}
                    <span className="ml-1 font-medium text-foreground">
                      {teacher?.averageRating}
                    </span>
                    <span className="text-xs">
                      ({teacher?.totalRatings})
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} />
                  <span>{teacher?.responseRate}% response rate</span>
                </div>
              </div>

              {/* Achievements */}
              {teacher?.achievements && teacher?.achievements?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {teacher?.achievements?.slice(0, 3)?.map((achievement, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md border border-accent/20"
                    >
                      <Icon name="Award" size={10} className="inline mr-1" />
                      {achievement}
                    </span>
                  ))}
                  {teacher?.achievements?.length > 3 && (
                    <span className="text-xs text-muted-foreground px-2 py-1">
                      +{teacher?.achievements?.length - 3} more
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
              onClick={() => onViewProfile?.(teacher?.id, 'teacher')}
              className="flex items-center space-x-2"
            >
              <Icon name="Eye" size={16} />
              <span>View Profile</span>
            </Button>
            <Button
              size="sm"
              onClick={() => onFollow?.(teacher?.id, 'teacher')}
              className="flex items-center space-x-2"
            >
              <Icon name={teacher?.isFollowing ? "UserCheck" : "UserPlus"} size={16} />
              <span>{teacher?.isFollowing ? 'Following' : 'Follow'}</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onMessage?.(teacher?.id, 'teacher')}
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

export default TeacherCard;