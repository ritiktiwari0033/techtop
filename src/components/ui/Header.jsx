import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const Header = () => {
  const location = useLocation();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);
  const notificationRef = useRef(null);

  const navigationItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'Home' },
    { label: 'Ask & Answer', path: '/doubts-q-a', icon: 'MessageCircleQuestion' },
    { label: 'Create', path: '/create-post', icon: 'Plus' },
    { label: 'Profile', path: '/user-profile', icon: 'User' }
  ];

  const notifications = [
    { id: 1, type: 'answer', message: 'John answered your question about React hooks', time: '2 min ago', unread: true },
    { id: 2, type: 'follow', message: 'Sarah started following you', time: '1 hour ago', unread: true },
    { id: 3, type: 'like', message: 'Your post received 5 new likes', time: '3 hours ago', unread: false }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setIsSearchExpanded(false);
      }
      if (userMenuRef?.current && !userMenuRef?.current?.contains(event?.target)) {
        setIsUserMenuOpen(false);
      }
      if (notificationRef?.current && !notificationRef?.current?.contains(event?.target)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      console.log('Searching for:', searchQuery);
      // Handle search logic here
    }
  };

  const handleNotificationClick = (notificationId) => {
    console.log('Notification clicked:', notificationId);
    // Handle notification click logic
  };

  const markAllAsRead = () => {
    setNotificationCount(0);
    console.log('All notifications marked as read');
  };

  const isActive = (path) => location?.pathname === path;

  return (
    <header className="sticky top-0 z-100 bg-card border-b border-border shadow-elevation-1">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2 flex-shrink-0">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="GraduationCap" size={20} color="white" />
            </div>
            <span className="text-xl font-heading font-semibold text-foreground">TechTop</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {item?.label}
              </Link>
            ))}
          </nav>

          {/* Search, Notifications, and User Menu */}
          <div className="flex items-center space-x-3">
            {/* Search */}
            <div ref={searchRef} className="relative">
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <div className={`transition-all duration-250 ${
                  isSearchExpanded ? 'w-64' : 'w-10'
                } md:w-64`}>
                  <Input
                    type="search"
                    placeholder="Search users, posts, topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className={`transition-all duration-250 ${
                      isSearchExpanded ? 'opacity-100' : 'opacity-0 md:opacity-100'
                    }`}
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className={`ml-2 md:hidden ${isSearchExpanded ? 'hidden' : 'flex'}`}
                  onClick={() => setIsSearchExpanded(true)}
                >
                  <Icon name="Search" size={20} />
                </Button>
              </form>
            </div>

            {/* Notifications */}
            <div ref={notificationRef} className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className="relative"
              >
                <Icon name="Bell" size={20} />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {notificationCount}
                  </span>
                )}
              </Button>

              {isNotificationOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-elevation-3 animate-slide-down">
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-medium text-foreground">Notifications</h3>
                      {notificationCount > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={markAllAsRead}
                          className="text-xs"
                        >
                          Mark all read
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications?.map((notification) => (
                      <div
                        key={notification?.id}
                        onClick={() => handleNotificationClick(notification?.id)}
                        className={`p-4 border-b border-border last:border-b-0 cursor-pointer hover:bg-muted transition-colors ${
                          notification?.unread ? 'bg-accent/5' : ''
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            notification?.unread ? 'bg-accent' : 'bg-transparent'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-foreground">{notification?.message}</p>
                            <p className="text-xs text-muted-foreground mt-1">{notification?.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div ref={userMenuRef} className="relative">
              <Button
                variant="ghost"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-2 px-3"
              >
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <span className="hidden md:block text-sm font-medium text-foreground">John Doe</span>
                <Icon name="ChevronDown" size={16} className={`transition-transform duration-200 ${
                  isUserMenuOpen ? 'rotate-180' : ''
                }`} />
              </Button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevation-3 animate-slide-down">
                  <div className="p-2">
                    <Link
                      to="/user-profile"
                      className="flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-colors"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <Icon name="User" size={16} />
                      <span>Profile</span>
                    </Link>
                    <button
                      className="flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-colors w-full text-left"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        console.log('Settings clicked');
                      }}
                    >
                      <Icon name="Settings" size={16} />
                      <span>Settings</span>
                    </button>
                    <button
                      className="flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-colors w-full text-left"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        console.log('Help clicked');
                      }}
                    >
                      <Icon name="HelpCircle" size={16} />
                      <span>Help</span>
                    </button>
                    <div className="border-t border-border my-1" />
                    <button
                      className="flex items-center space-x-2 px-3 py-2 text-sm text-destructive hover:bg-muted rounded-md transition-colors w-full text-left"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        console.log('Logout clicked');
                      }}
                    >
                      <Icon name="LogOut" size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-150">
          <div className="flex items-center justify-around py-2">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-md transition-colors duration-200 ${
                  isActive(item?.path)
                    ? 'text-primary' :'text-muted-foreground'
                }`}
              >
                <Icon name={item?.icon} size={20} />
                <span className="text-xs font-medium">{item?.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;