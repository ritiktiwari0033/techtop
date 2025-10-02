import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ActivityTab = ({ activities }) => {
  const formatDate = (date) => {
    const now = new Date();
    const activityDate = new Date(date);
    const diffInHours = Math.floor((now - activityDate) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return activityDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'post': return 'FileText';
      case 'answer': return 'MessageCircleQuestion';
      case 'like': return 'Heart';
      case 'comment': return 'MessageCircle';
      case 'follow': return 'UserPlus';
      case 'share': return 'Share';
      case 'achievement': return 'Award';
      default: return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'post': return 'text-blue-600';
      case 'answer': return 'text-green-600';
      case 'like': return 'text-red-600';
      case 'comment': return 'text-purple-600';
      case 'follow': return 'text-indigo-600';
      case 'share': return 'text-orange-600';
      case 'achievement': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const getActivityMessage = (activity) => {
    switch (activity?.type) {
      case 'post':
        return `Posted "${activity?.content?.substring(0, 50)}${activity?.content?.length > 50 ? '...' : ''}"`;
      case 'answer':
        return `Answered a question in ${activity?.subject}`;
      case 'like':
        return `Liked ${activity?.targetUser}'s post`;
      case 'comment':
        return `Commented on ${activity?.targetUser}'s post`;
      case 'follow':
        return `Started following ${activity?.targetUser}`;
      case 'share':
        return `Shared ${activity?.targetUser}'s post`;
      case 'achievement':
        return `Earned "${activity?.achievement}" badge`;
      default:
        return activity?.message || 'Activity';
    }
  };

  if (activities?.length === 0) {
    return (
      <div className="bg-card rounded-lg shadow-elevation-1 p-8 text-center">
        <Icon name="Activity" size={48} className="mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-heading font-medium text-foreground mb-2">No recent activity</h3>
        <p className="text-muted-foreground">This user hasn't been active recently.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities?.map((activity) => (
        <div key={activity?.id} className="bg-card rounded-lg shadow-elevation-1 p-4">
          <div className="flex items-start gap-4">
            {/* Activity Icon */}
            <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-muted flex items-center justify-center ${getActivityColor(activity?.type)}`}>
              <Icon name={getActivityIcon(activity?.type)} size={18} />
            </div>

            {/* Activity Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-foreground">{getActivityMessage(activity)}</p>
                  <p className="text-sm text-muted-foreground mt-1">{formatDate(activity?.timestamp)}</p>
                </div>
                
                {/* Score Badge */}
                {activity?.scoreEarned && (
                  <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-1 rounded-md ml-4">
                    <Icon name="Plus" size={12} />
                    <span className="text-sm font-medium">{activity?.scoreEarned}</span>
                  </div>
                )}
              </div>

              {/* Activity Preview */}
              {activity?.preview && (
                <div className="mt-3 p-3 bg-muted/30 rounded-lg">
                  {activity?.preview?.type === 'text' && (
                    <p className="text-sm text-foreground">{activity?.preview?.content}</p>
                  )}
                  {activity?.preview?.type === 'image' && (
                    <div className="w-16 h-16 rounded overflow-hidden">
                      <Image
                        src={activity?.preview?.url}
                        alt="Activity preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {activity?.preview?.type === 'question' && (
                    <div>
                      <p className="text-sm font-medium text-foreground">{activity?.preview?.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity?.preview?.subject}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Engagement Stats */}
              {activity?.engagement && (
                <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                  {activity?.engagement?.likes > 0 && (
                    <div className="flex items-center gap-1">
                      <Icon name="Heart" size={14} />
                      <span>{activity?.engagement?.likes}</span>
                    </div>
                  )}
                  {activity?.engagement?.comments > 0 && (
                    <div className="flex items-center gap-1">
                      <Icon name="MessageCircle" size={14} />
                      <span>{activity?.engagement?.comments}</span>
                    </div>
                  )}
                  {activity?.engagement?.shares > 0 && (
                    <div className="flex items-center gap-1">
                      <Icon name="Share" size={14} />
                      <span>{activity?.engagement?.shares}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityTab;