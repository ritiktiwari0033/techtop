import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SpotlightSection = ({ spotlight, isLoading, onViewProfile }) => {
  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-muted rounded w-3/4"></div>
          <div className="space-y-3">
            {[1, 2, 3]?.map((item) => (
              <div key={item} className="space-y-2">
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-3 bg-muted rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Rising Stars */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="TrendingUp" size={20} className="text-accent" />
          <h3 className="font-heading font-semibold text-foreground text-lg">
            Rising Stars
          </h3>
        </div>
        
        <div className="space-y-4">
          {spotlight?.risingStars?.map((star) => (
            <div key={star?.id} className="border border-border rounded-lg p-4 bg-gradient-to-r from-accent/5 to-transparent">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-heading font-semibold text-foreground text-sm">
                  {star?.name}
                </h4>
                <div className="flex items-center space-x-1 text-green-600">
                  <Icon name="ArrowUp" size={14} />
                  <span className="text-sm font-semibold">{star?.scoreGrowth}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-3">{star?.achievement}</p>
              <Button
                size="xs"
                variant="outline"
                onClick={() => onViewProfile?.(star?.id, star?.type)}
                className="w-full"
              >
                View Profile
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Milestones */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Award" size={20} className="text-primary" />
          <h3 className="font-heading font-semibold text-foreground text-lg">
            Recent Milestones
          </h3>
        </div>
        
        <div className="space-y-4">
          {spotlight?.milestones?.map((milestone) => (
            <div key={milestone?.id} className="border border-border rounded-lg p-4 bg-gradient-to-r from-primary/5 to-transparent">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon name="Trophy" size={14} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-semibold text-foreground text-sm mb-1">
                    {milestone?.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    Achieved by <span className="font-medium text-foreground">{milestone?.achiever}</span>
                  </p>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => onViewProfile?.(milestone?.id, milestone?.type)}
                    className="w-full"
                  >
                    Congratulate
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="BarChart3" size={20} className="text-secondary" />
          <h3 className="font-heading font-semibold text-foreground text-lg">
            Quick Stats
          </h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-primary mb-1">2.4K+</div>
            <div className="text-xs text-muted-foreground">Active Teachers</div>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-secondary mb-1">450+</div>
            <div className="text-xs text-muted-foreground">Organizations</div>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">98.5K</div>
            <div className="text-xs text-muted-foreground">Questions Answered</div>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-1">4.8</div>
            <div className="text-xs text-muted-foreground">Avg Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpotlightSection;