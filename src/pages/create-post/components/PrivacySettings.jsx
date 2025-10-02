import React from 'react';
import Icon from '../../../components/AppIcon';

const PrivacySettings = ({ privacy, setPrivacy, allowComments, setAllowComments, allowSharing, setAllowSharing }) => {
  const privacyOptions = [
    {
      id: 'public',
      label: 'Public',
      description: 'Anyone can see this post',
      icon: 'Globe',
      color: 'text-green-600'
    },
    {
      id: 'followers',
      label: 'Followers Only',
      description: 'Only your followers can see this post',
      icon: 'Users',
      color: 'text-blue-600'
    },
    {
      id: 'private',
      label: 'Private Groups',
      description: 'Only members of selected groups can see this post',
      icon: 'Lock',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="font-heading font-medium text-foreground mb-4">Privacy & Interaction Settings</h3>
      {/* Privacy Options */}
      <div className="mb-6">
        <h4 className="font-medium text-foreground mb-3">Who can see this post?</h4>
        <div className="space-y-2">
          {privacyOptions?.map((option) => (
            <label
              key={option?.id}
              className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                privacy === option?.id
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <input
                type="radio"
                name="privacy"
                value={option?.id}
                checked={privacy === option?.id}
                onChange={(e) => setPrivacy(e?.target?.value)}
                className="sr-only"
              />
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                privacy === option?.id ? 'bg-primary/10' : 'bg-muted'
              }`}>
                <Icon name={option?.icon} size={16} className={privacy === option?.id ? option?.color : 'text-muted-foreground'} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{option?.label}</p>
                <p className="text-sm text-muted-foreground">{option?.description}</p>
              </div>
              {privacy === option?.id && (
                <Icon name="Check" size={16} className="text-primary" />
              )}
            </label>
          ))}
        </div>
      </div>
      {/* Interaction Settings */}
      <div>
        <h4 className="font-medium text-foreground mb-3">Interaction Settings</h4>
        <div className="space-y-3">
          {/* Allow Comments */}
          <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <Icon name="MessageSquare" size={16} className="text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Allow Comments</p>
                <p className="text-sm text-muted-foreground">Users can comment on your post</p>
              </div>
            </div>
            <div className="relative">
              <input
                type="checkbox"
                checked={allowComments}
                onChange={(e) => setAllowComments(e?.target?.checked)}
                className="sr-only"
              />
              <div className={`w-12 h-6 rounded-full transition-colors ${
                allowComments ? 'bg-primary' : 'bg-border'
              }`}>
                <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                  allowComments ? 'translate-x-6' : 'translate-x-0.5'
                } mt-0.5`} />
              </div>
            </div>
          </label>

          {/* Allow Sharing */}
          <label className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <Icon name="Share2" size={16} className="text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">Allow Sharing</p>
                <p className="text-sm text-muted-foreground">Users can share your post with others</p>
              </div>
            </div>
            <div className="relative">
              <input
                type="checkbox"
                checked={allowSharing}
                onChange={(e) => setAllowSharing(e?.target?.checked)}
                className="sr-only"
              />
              <div className={`w-12 h-6 rounded-full transition-colors ${
                allowSharing ? 'bg-primary' : 'bg-border'
              }`}>
                <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                  allowSharing ? 'translate-x-6' : 'translate-x-0.5'
                } mt-0.5`} />
              </div>
            </div>
          </label>
        </div>
      </div>
      {/* Privacy Notice */}
      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Shield" size={16} className="text-muted-foreground mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <p className="font-medium mb-1">Privacy Notice:</p>
            <p className="text-xs">
              Your privacy settings control who can see and interact with your content. 
              You can change these settings anytime from your post options.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacySettings;