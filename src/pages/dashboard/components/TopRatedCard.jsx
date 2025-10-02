import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TopRatedCard = ({ user, onViewProfile, onFollow }) => {
  const getRoleIcon = (role) => {
    switch (role?.toLowerCase()) {
      case 'teacher': return 'GraduationCap';
      case 'organization': return 'Building';
      case 'student': return 'BookOpen';
      default: return 'User';
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'teacher': return 'bg-primary text-primary-foreground';
      case 'organization': return 'bg-secondary text-secondary-foreground';
      case 'student': return 'bg-accent text-accent-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-elevation-2 transition-shadow">
      <div className="flex items-start space-x-3">
        <div className="relative">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
            <Image 
              src={user?.avatar} 
              alt={user?.name}
              className="w-full h-full object-cover"
            />
          </div>
          {user?.verified && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
              <Icon name="Check" size={12} color="white" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-heading font-semibold text-foreground text-sm truncate">{user?.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user?.role)}`}>
              {user?.role}
            </span>
          </div>
          
          <div className="flex items-center space-x-3 text-xs text-muted-foreground mb-2">
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={12} className="text-accent fill-current" />
              <span className="font-medium">{user?.score}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={12} />
              <span>{user?.followers?.toLocaleString()}</span>
            </div>
          </div>
          
          {user?.specialization && (
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{user?.specialization}</p>
          )}
          
          <div className="flex items-center space-x-2">
            <Button
              size="xs"
              variant="outline"
              onClick={() => onViewProfile?.(user?.id)}
              className="flex-1"
            >
              View Profile
            </Button>
            <Button
              size="xs"
              onClick={() => onFollow?.(user?.id)}
              className="flex-1"
            >
              {user?.isFollowing ? 'Following' : 'Follow'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopRatedCard;