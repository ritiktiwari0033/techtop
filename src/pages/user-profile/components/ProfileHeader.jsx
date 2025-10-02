import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ user, isOwnProfile, onFollow, onMessage, onEdit }) => {
  const [isFollowing, setIsFollowing] = useState(user?.isFollowing);
  const [followerCount, setFollowerCount] = useState(user?.followers);

  const handleFollowClick = () => {
    const newFollowingState = !isFollowing;
    setIsFollowing(newFollowingState);
    setFollowerCount(prev => newFollowingState ? prev + 1 : prev - 1);
    onFollow(newFollowingState);
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'teacher': return 'GraduationCap';
      case 'student': return 'BookOpen';
      case 'parent': return 'Users';
      case 'organization': return 'Building2';
      default: return 'User';
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'teacher': return 'bg-blue-100 text-blue-800';
      case 'student': return 'bg-green-100 text-green-800';
      case 'parent': return 'bg-purple-100 text-purple-800';
      case 'organization': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-elevation-2 p-6 mb-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
        {/* Profile Image */}
        <div className="relative">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-border">
            <Image
              src={user?.avatar}
              alt={user?.name}
              className="w-full h-full object-cover"
            />
          </div>
          {user?.isVerified && (
            <div className="absolute -bottom-2 -right-2 bg-success rounded-full p-2">
              <Icon name="CheckCircle" size={20} color="white" />
            </div>
          )}
        </div>

        {/* Profile Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-heading font-bold text-foreground">{user?.name}</h1>
                <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getRoleBadgeColor(user?.role)}`}>
                  <Icon name={getRoleIcon(user?.role)} size={16} />
                  <span className="capitalize">{user?.role}</span>
                </div>
              </div>
              
              {user?.title && (
                <p className="text-lg text-muted-foreground mb-2">{user?.title}</p>
              )}
              
              {user?.location && (
                <div className="flex items-center gap-2 text-muted-foreground mb-3">
                  <Icon name="MapPin" size={16} />
                  <span>{user?.location}</span>
                </div>
              )}

              {user?.bio && (
                <p className="text-foreground max-w-2xl">{user?.bio}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {isOwnProfile ? (
                <Button variant="outline" onClick={onEdit} iconName="Edit" iconPosition="left">
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    variant={isFollowing ? "outline" : "default"}
                    onClick={handleFollowClick}
                    iconName={isFollowing ? "UserMinus" : "UserPlus"}
                    iconPosition="left"
                  >
                    {isFollowing ? 'Unfollow' : 'Follow'}
                  </Button>
                  <Button variant="outline" onClick={onMessage} iconName="MessageCircle" iconPosition="left">
                    Message
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-heading font-bold text-foreground">{user?.posts}</div>
          <div className="text-sm text-muted-foreground">Posts</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-heading font-bold text-foreground">{followerCount}</div>
          <div className="text-sm text-muted-foreground">Followers</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-heading font-bold text-foreground">{user?.following}</div>
          <div className="text-sm text-muted-foreground">Following</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-heading font-bold text-primary">{user?.score}</div>
          <div className="text-sm text-muted-foreground">Score</div>
        </div>
      </div>
      {/* Certifications for Teachers/Organizations */}
      {(user?.role === 'teacher' || user?.role === 'organization') && user?.certifications && user?.certifications?.length > 0 && (
        <div className="mt-6 pt-6 border-t border-border">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-3">Certifications</h3>
          <div className="flex flex-wrap gap-2">
            {user?.certifications?.map((cert, index) => (
              <div key={index} className="inline-flex items-center gap-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm">
                <Icon name="Award" size={14} />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileHeader;