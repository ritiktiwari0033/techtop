import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'create-post',
      label: 'Create Post',
      icon: 'Plus',
      description: 'Share your thoughts',
      action: () => navigate('/create-post'),
      variant: 'default'
    },
    {
      id: 'ask-question',
      label: 'Ask Question',
      icon: 'MessageCircleQuestion',
      description: 'Get help from experts',
      action: () => navigate('/doubts-q-a'),
      variant: 'outline'
    },
    {
      id: 'browse-jobs',
      label: 'Browse Jobs',
      icon: 'Briefcase',
      description: 'Find opportunities',
      action: () => console.log('Navigate to jobs'),
      variant: 'outline'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <h2 className="font-heading font-semibold text-foreground mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions?.map((action) => (
          <Button
            key={action?.id}
            variant={action?.variant}
            onClick={action?.action}
            className="h-auto p-4 flex flex-col items-center space-y-2 hover:shadow-elevation-2 transition-shadow"
          >
            <Icon name={action?.icon} size={24} />
            <div className="text-center">
              <p className="font-medium">{action?.label}</p>
              <p className="text-xs opacity-70">{action?.description}</p>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;