import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import NotificationCard from './components/NotificationCard';
import FilterTabs from './components/FilterTabs';
import BulkActions from './components/BulkActions';
import NotificationSkeleton from './components/NotificationSkeleton';
import { Bell, Settings, Archive, Check } from 'lucide-react';

const Notifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  // Mock notification data
  const mockNotifications = [
    {
      id: 'n1',
      type: 'like',
      title: 'Sarah Johnson liked your post',
      message: 'Your calculus teaching methods post received a new like',
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        role: 'Mathematics Teacher'
      },
      timestamp: new Date(Date.now() - 300000), // 5 minutes ago
      isRead: false,
      actionUrl: '/dashboard/post/123',
      priority: 'normal'
    },
    {
      id: 'n2',
      type: 'comment',
      title: 'New comment on your post',
      message: 'Michael Chen commented: "Could you share more resources on this topic?"',
      user: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        role: 'Student'
      },
      timestamp: new Date(Date.now() - 900000), // 15 minutes ago
      isRead: false,
      actionUrl: '/dashboard/post/123',
      priority: 'normal'
    },
    {
      id: 'n3',
      type: 'follower',
      title: 'New follower',
      message: 'Emma Wilson started following you',
      user: {
        name: 'Emma Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        role: 'Parent'
      },
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      isRead: true,
      actionUrl: '/user-profile/emma-wilson',
      priority: 'normal'
    },
    {
      id: 'n4',
      type: 'job_application',
      title: 'New job application received',
      message: 'Alex Rodriguez applied for Mathematics Teacher position at your institution',
      user: {
        name: 'Alex Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        role: 'Teacher'
      },
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      isRead: false,
      actionUrl: '/job-applications/456',
      priority: 'high'
    },
    {
      id: 'n5',
      type: 'doubt_response',
      title: 'Your doubt was answered',
      message: 'Dr. Emily Rodriguez answered your calculus question about derivatives',
      user: {
        name: 'Dr. Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
        role: 'Physics Teacher'
      },
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      isRead: true,
      actionUrl: '/doubts-q-a/question/789',
      priority: 'high'
    },
    {
      id: 'n6',
      type: 'system',
      title: 'Platform Update',
      message: 'New features have been added to the mobile app. Update now to enjoy enhanced experience!',
      user: null,
      timestamp: new Date(Date.now() - 86400000), // 1 day ago
      isRead: false,
      actionUrl: null,
      priority: 'normal'
    },
    {
      id: 'n7',
      type: 'share',
      title: 'Your post was shared',
      message: 'TechVidya Institute shared your React project post',
      user: {
        name: 'TechVidya Institute',
        avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=150&fit=crop',
        role: 'Educational Organization'
      },
      timestamp: new Date(Date.now() - 14400000), // 4 hours ago
      isRead: true,
      actionUrl: '/dashboard/post/456',
      priority: 'normal'
    },
    {
      id: 'n8',
      type: 'course_update',
      title: 'Course enrollment confirmed',
      message: 'You have been successfully enrolled in "Advanced Machine Learning" course',
      user: {
        name: 'AI Learning Hub',
        avatar: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=150&h=150&fit=crop',
        role: 'Educational Organization'
      },
      timestamp: new Date(Date.now() - 172800000), // 2 days ago
      isRead: true,
      actionUrl: '/courses/ml-advanced',
      priority: 'normal'
    }
  ];

  // Filter types with counts
  const filterTypes = [
    { key: 'all', label: 'All', count: mockNotifications?.length },
    { key: 'unread', label: 'Unread', count: mockNotifications?.filter(n => !n?.isRead)?.length },
    { key: 'likes', label: 'Likes', count: mockNotifications?.filter(n => n?.type === 'like')?.length },
    { key: 'comments', label: 'Comments', count: mockNotifications?.filter(n => n?.type === 'comment')?.length },
    { key: 'followers', label: 'Followers', count: mockNotifications?.filter(n => n?.type === 'follower')?.length },
    { key: 'jobs', label: 'Jobs', count: mockNotifications?.filter(n => n?.type === 'job_application')?.length },
    { key: 'doubts', label: 'Doubts', count: mockNotifications?.filter(n => n?.type === 'doubt_response')?.length },
    { key: 'system', label: 'System', count: mockNotifications?.filter(n => n?.type === 'system')?.length }
  ];

  // Load notifications
  useEffect(() => {
    const loadNotifications = async () => {
      setIsLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setNotifications(mockNotifications);
      setUnreadCount(mockNotifications?.filter(n => !n?.isRead)?.length);
      setIsLoading(false);
    };

    loadNotifications();
  }, []);

  // Filter notifications based on active filter
  const filteredNotifications = notifications?.filter(notification => {
    switch (activeFilter) {
      case 'unread':
        return !notification?.isRead;
      case 'likes':
        return notification?.type === 'like';
      case 'comments':
        return notification?.type === 'comment';
      case 'followers':
        return notification?.type === 'follower';
      case 'jobs':
        return notification?.type === 'job_application';
      case 'doubts':
        return notification?.type === 'doubt_response';
      case 'system':
        return notification?.type === 'system';
      default:
        return true;
    }
  });

  // Mark as read handler
  const handleMarkAsRead = (notificationId) => {
    setNotifications(prev => 
      prev?.map(notification => 
        notification?.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  // Mark as unread handler
  const handleMarkAsUnread = (notificationId) => {
    setNotifications(prev => 
      prev?.map(notification => 
        notification?.id === notificationId 
          ? { ...notification, isRead: false }
          : notification
      )
    );
    setUnreadCount(prev => prev + 1);
  };

  // Delete notification handler
  const handleDelete = (notificationId) => {
    const notification = notifications?.find(n => n?.id === notificationId);
    setNotifications(prev => prev?.filter(n => n?.id !== notificationId));
    if (!notification?.isRead) {
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
  };

  // Navigate to content
  const handleNavigate = (actionUrl, notificationId) => {
    if (!actionUrl) return;
    
    // Mark as read when navigating
    handleMarkAsRead(notificationId);
    navigate(actionUrl);
  };

  // Selection handlers
  const handleSelectNotification = (notificationId, isSelected) => {
    if (isSelected) {
      setSelectedNotifications(prev => [...prev, notificationId]);
    } else {
      setSelectedNotifications(prev => prev?.filter(id => id !== notificationId));
    }
  };

  const handleSelectAll = () => {
    const allIds = filteredNotifications?.map(n => n?.id);
    setSelectedNotifications(allIds);
  };

  const handleDeselectAll = () => {
    setSelectedNotifications([]);
  };

  // Bulk actions
  const handleBulkMarkAsRead = () => {
    setNotifications(prev =>
      prev?.map(notification =>
        selectedNotifications?.includes(notification?.id)
          ? { ...notification, isRead: true }
          : notification
      )
    );
    const unreadSelected = notifications?.filter(n => 
      selectedNotifications?.includes(n?.id) && !n?.isRead
    )?.length;
    setUnreadCount(prev => Math.max(0, prev - unreadSelected));
    setSelectedNotifications([]);
  };

  const handleBulkDelete = () => {
    const unreadSelected = notifications?.filter(n => 
      selectedNotifications?.includes(n?.id) && !n?.isRead
    )?.length;
    setNotifications(prev => 
      prev?.filter(notification => !selectedNotifications?.includes(notification?.id))
    );
    setUnreadCount(prev => Math.max(0, prev - unreadSelected));
    setSelectedNotifications([]);
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev?.map(notification => ({ ...notification, isRead: true }))
    );
    setUnreadCount(0);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 lg:px-6 py-6">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Bell className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
              <p className="text-muted-foreground">
                {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up!'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-primary hover:bg-primary/10 rounded-lg transition-colors"
              >
                <Check className="h-4 w-4" />
                <span>Mark all as read</span>
              </button>
            )}
            
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <FilterTabs
          filterTypes={filterTypes}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Bulk Actions */}
        {selectedNotifications?.length > 0 && (
          <BulkActions
            selectedCount={selectedNotifications?.length}
            totalCount={filteredNotifications?.length}
            onSelectAll={handleSelectAll}
            onDeselectAll={handleDeselectAll}
            onMarkAsRead={handleBulkMarkAsRead}
            onDelete={handleBulkDelete}
          />
        )}

        {/* Notifications List */}
        <div className="space-y-1">
          {isLoading ? (
            <NotificationSkeleton count={6} />
          ) : filteredNotifications?.length === 0 ? (
            <div className="text-center py-12">
              <div className="p-3 bg-muted/50 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Archive className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No notifications</h3>
              <p className="text-muted-foreground">
                {activeFilter === 'all' ? "You're all caught up! No new notifications."
                  : `No ${filterTypes?.find(f => f?.key === activeFilter)?.label?.toLowerCase()} notifications.`
                }
              </p>
            </div>
          ) : (
            filteredNotifications?.map((notification) => (
              <NotificationCard
                key={notification?.id}
                notification={notification}
                isSelected={selectedNotifications?.includes(notification?.id)}
                onSelect={handleSelectNotification}
                onMarkAsRead={handleMarkAsRead}
                onMarkAsUnread={handleMarkAsUnread}
                onDelete={handleDelete}
                onNavigate={handleNavigate}
              />
            ))
          )}
        </div>

        {/* Load More Button (for future implementation) */}
        {!isLoading && filteredNotifications?.length > 0 && (
          <div className="text-center mt-8">
            <button className="px-6 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Load older notifications
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;