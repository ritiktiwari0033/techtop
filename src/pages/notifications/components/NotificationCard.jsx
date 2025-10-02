import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { 
  Heart, 
  MessageCircle, 
  UserPlus, 
  Briefcase, 
  HelpCircle, 
  Bell,
  Share2,
  BookOpen,
  MoreHorizontal,
  Check,
  CheckCheck,
  Trash2,
  ExternalLink
} from 'lucide-react';

const NotificationCard = ({
  notification,
  isSelected,
  onSelect,
  onMarkAsRead,
  onMarkAsUnread,
  onDelete,
  onNavigate
}) => {
  const [showActions, setShowActions] = useState(false);

  // Get notification icon based on type
  const getNotificationIcon = (type, priority) => {
    const iconClasses = `h-5 w-5 ${priority === 'high' ? 'text-red-500' : 'text-primary'}`;
    
    switch (type) {
      case 'like':
        return <Heart className={iconClasses} fill="currentColor" />;
      case 'comment':
        return <MessageCircle className={iconClasses} />;
      case 'follower':
        return <UserPlus className={iconClasses} />;
      case 'job_application':
        return <Briefcase className={iconClasses} />;
      case 'doubt_response':
        return <HelpCircle className={iconClasses} />;
      case 'share':
        return <Share2 className={iconClasses} />;
      case 'course_update':
        return <BookOpen className={iconClasses} />;
      case 'system':
        return <Bell className={iconClasses} />;
      default:
        return <Bell className={iconClasses} />;
    }
  };

  // Get notification color theme
  const getThemeColors = (type, isRead) => {
    const baseClasses = isRead 
      ? 'bg-card hover:bg-muted/50' :'bg-primary/5 border-l-4 border-l-primary hover:bg-primary/10';
    
    return baseClasses;
  };

  const handleCardClick = (e) => {
    // Don't navigate if clicking on action buttons or checkbox
    if (e?.target?.closest('.notification-actions') || e?.target?.closest('.notification-checkbox')) {
      return;
    }
    
    if (notification?.actionUrl) {
      onNavigate?.(notification?.actionUrl, notification?.id);
    }
  };

  const handleMarkAsRead = (e) => {
    e?.stopPropagation();
    onMarkAsRead?.(notification?.id);
    setShowActions(false);
  };

  const handleMarkAsUnread = (e) => {
    e?.stopPropagation();
    onMarkAsUnread?.(notification?.id);
    setShowActions(false);
  };

  const handleDelete = (e) => {
    e?.stopPropagation();
    onDelete?.(notification?.id);
    setShowActions(false);
  };

  return (
    <div
      className={`
        group relative p-4 rounded-lg border transition-all duration-200 cursor-pointer
        ${getThemeColors(notification?.type, notification?.isRead)}
        ${isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''}
        ${notification?.actionUrl ? 'hover:shadow-sm' : 'cursor-default'}
      `}
      onClick={handleCardClick}
    >
      <div className="flex items-start space-x-3">
        {/* Selection Checkbox */}
        <div className="notification-checkbox flex-shrink-0 pt-1">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => onSelect?.(notification?.id, e?.target?.checked)}
            className="rounded border-border text-primary focus:ring-primary focus:ring-offset-0 focus:ring-2"
          />
        </div>

        {/* Notification Icon */}
        <div className="flex-shrink-0 pt-1">
          {getNotificationIcon(notification?.type, notification?.priority)}
        </div>

        {/* User Avatar (if available) */}
        {notification?.user && (
          <div className="flex-shrink-0">
            <img
              src={notification?.user?.avatar}
              alt={notification?.user?.name}
              className="h-10 w-10 rounded-full object-cover"
            />
          </div>
        )}

        {/* Notification Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className={`text-sm font-medium ${!notification?.isRead ? 'text-foreground font-semibold' : 'text-foreground'}`}>
                {notification?.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {notification?.message}
              </p>

              {notification?.user && (
                <p className="text-xs text-muted-foreground mt-1">
                  {notification?.user?.role}
                </p>
              )}
            </div>

            {/* Actions Menu */}
            <div className="notification-actions flex-shrink-0 relative">
              <button
                onClick={(e) => {
                  e?.stopPropagation();
                  setShowActions(!showActions);
                }}
                className="p-1 text-muted-foreground hover:text-foreground rounded transition-colors opacity-0 group-hover:opacity-100"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>

              {/* Actions Dropdown */}
              {showActions && (
                <div className="absolute right-0 top-8 w-48 bg-popover border border-border rounded-lg shadow-lg z-10">
                  <div className="py-1">
                    {!notification?.isRead ? (
                      <button
                        onClick={handleMarkAsRead}
                        className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <Check className="h-4 w-4 mr-2" />
                        Mark as read
                      </button>
                    ) : (
                      <button
                        onClick={handleMarkAsUnread}
                        className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <CheckCheck className="h-4 w-4 mr-2" />
                        Mark as unread
                      </button>
                    )}
                    
                    {notification?.actionUrl && (
                      <button
                        onClick={(e) => {
                          e?.stopPropagation();
                          onNavigate?.(notification?.actionUrl, notification?.id);
                          setShowActions(false);
                        }}
                        className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View details
                      </button>
                    )}
                    
                    <button
                      onClick={handleDelete}
                      className="w-full flex items-center px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Timestamp and Status */}
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(notification?.timestamp, { addSuffix: true })}
            </span>
            
            <div className="flex items-center space-x-2">
              {notification?.priority === 'high' && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300">
                  Priority
                </span>
              )}
              
              {!notification?.isRead && (
                <div className="h-2 w-2 bg-primary rounded-full"></div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Click overlay for navigation */}
      {notification?.actionUrl && (
        <div className="absolute inset-0 rounded-lg bg-transparent" />
      )}
    </div>
  );
};

export default NotificationCard;