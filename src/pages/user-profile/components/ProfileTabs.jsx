import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ProfileTabs = ({ activeTab, onTabChange, user }) => {
  const tabs = [
    { id: 'posts', label: 'Posts', icon: 'FileText', count: user?.posts },
    { id: 'questions', label: 'Q&A', icon: 'MessageCircleQuestion', count: user?.answeredQuestions },
    { id: 'about', label: 'About', icon: 'User', count: null },
    { id: 'activity', label: 'Activity', icon: 'Activity', count: null }
  ];

  return (
    <div className="bg-card rounded-lg shadow-elevation-1 mb-6">
      <div className="border-b border-border">
        <nav className="flex overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => onTabChange(tab?.id)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
              {tab?.count !== null && (
                <span className={`px-2 py-1 rounded-full text-xs ${
                  activeTab === tab?.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  {tab?.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default ProfileTabs;