import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ stats }) => {
  const statItems = [
    {
      id: 'followers',
      label: 'Followers',
      value: stats?.followers || 0,
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 'following',
      label: 'Following',
      value: stats?.following || 0,
      icon: 'UserPlus',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      id: 'posts',
      label: 'Posts',
      value: stats?.posts || 0,
      icon: 'FileText',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      id: 'score',
      label: 'Score',
      value: stats?.score || 0,
      icon: 'Star',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <h2 className="font-heading font-semibold text-foreground mb-4">Your Stats</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statItems?.map((item) => (
          <div key={item?.id} className="text-center">
            <div className={`w-12 h-12 ${item?.bgColor} rounded-lg flex items-center justify-center mx-auto mb-2`}>
              <Icon name={item?.icon} size={20} className={item?.color} />
            </div>
            <p className="text-2xl font-heading font-bold text-foreground">
              {item?.value?.toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground">{item?.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsOverview;