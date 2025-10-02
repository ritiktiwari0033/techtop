import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'follow',
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        role: 'Teacher'
      },
      message: 'started following you',
      timestamp: new Date(Date.now() - 300000),
      unread: true
    },
    {
      id: 2,
      type: 'like',
      user: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        role: 'Student'
      },
      message: 'liked your post about React hooks',
      timestamp: new Date(Date.now() - 900000),
      unread: true
    },
    {
      id: 3,
      type: 'answer',
      user: {
        name: 'Dr. Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
        role: 'Teacher'
      },
      message: 'answered your question about JavaScript closures',
      timestamp: new Date(Date.now() - 1800000),
      unread: false
    },
    {
      id: 4,
      type: 'score',
      user: null,
      message: 'Your answer received 8 points from the community',
      timestamp: new Date(Date.now() - 3600000),
      unread: false
    }
  ]);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - timestamp) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'follow': return 'UserPlus';
      case 'like': return 'Heart';
      case 'answer': return 'MessageCircle';
      case 'score': return 'Star';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'follow': return 'text-primary';
      case 'like': return 'text-error';
      case 'answer': return 'text-secondary';
      case 'score': return 'text-accent';
      default: return 'text-muted-foreground';
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev?.map(notif => 
        notif?.id === id ? { ...notif, unread: false } : notif
      )
    );
  };

  const unreadCount = notifications?.filter(n => n?.unread)?.length;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading font-semibold text-foreground">Recent Activity</h2>
        {unreadCount > 0 && (
          <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full font-medium">
            {unreadCount} new
          </span>
        )}
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {notifications?.map((notification) => (
          <div
            key={notification?.id}
            className={`flex items-start space-x-3 p-3 rounded-lg transition-colors cursor-pointer ${
              notification?.unread ? 'bg-accent/5 hover:bg-accent/10' : 'hover:bg-muted'
            }`}
            onClick={() => markAsRead(notification?.id)}
          >
            <div className={`flex-shrink-0 ${getNotificationColor(notification?.type)}`}>
              <Icon name={getNotificationIcon(notification?.type)} size={18} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start space-x-2">
                {notification?.user && (
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    <Image 
                      src={notification?.user?.avatar} 
                      alt={notification?.user?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    {notification?.user && (
                      <span className="font-medium">{notification?.user?.name} </span>
                    )}
                    {notification?.message}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <p className="text-xs text-muted-foreground">
                      {formatTimeAgo(notification?.timestamp)}
                    </p>
                    {notification?.unread && (
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={() => console.log('View all notifications')}
        >
          View All Notifications
        </Button>
      </div>
    </div>
  );
};

export default NotificationPanel;