import React from 'react';
import Icon from '../../../components/AppIcon';

const LeaderboardTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'organizations',
      label: 'Top Organizations',
      icon: 'Building',
      description: 'Leading educational institutions'
    },
    {
      id: 'teachers',
      label: 'Top Teachers',
      icon: 'GraduationCap',
      description: 'Highest-rated educators'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="flex">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange?.(tab?.id)}
            className={`flex-1 px-6 py-4 flex items-center justify-center space-x-3 transition-colors relative ${
              activeTab === tab?.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={20} />
            <div className="text-left">
              <div className="font-heading font-semibold text-sm">{tab?.label}</div>
              <div className="text-xs opacity-90">{tab?.description}</div>
            </div>
            
            {activeTab === tab?.id && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-foreground" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LeaderboardTabs;