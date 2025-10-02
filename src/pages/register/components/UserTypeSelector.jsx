import React from 'react';
import Icon from '../../../components/AppIcon';

const UserTypeSelector = ({ selectedType, onTypeSelect }) => {
  const userTypes = [
    {
      id: 'teacher',
      label: 'Teacher',
      description: 'Educators looking to share knowledge and build reputation',
      icon: 'GraduationCap',
      color: 'bg-blue-50 border-blue-200 text-blue-700'
    },
    {
      id: 'student',
      label: 'Student',
      description: 'Learners seeking academic support and career guidance',
      icon: 'BookOpen',
      color: 'bg-green-50 border-green-200 text-green-700'
    },
    {
      id: 'parent',
      label: 'Parent',
      description: 'Parents supporting their children\'s educational journey',
      icon: 'Users',
      color: 'bg-purple-50 border-purple-200 text-purple-700'
    },
    {
      id: 'organization',
      label: 'Organization',
      description: 'Educational institutions and learning centers',
      icon: 'Building2',
      color: 'bg-orange-50 border-orange-200 text-orange-700'
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-heading font-semibold text-foreground">Choose Your Role</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {userTypes?.map((type) => (
          <div
            key={type?.id}
            onClick={() => onTypeSelect(type?.id)}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-elevation-2 ${
              selectedType === type?.id
                ? `${type?.color} border-opacity-100 shadow-elevation-2`
                : 'bg-card border-border hover:border-primary/30'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${
                selectedType === type?.id ? 'bg-white/50' : 'bg-muted'
              }`}>
                <Icon 
                  name={type?.icon} 
                  size={24} 
                  color={selectedType === type?.id ? 'currentColor' : 'var(--color-muted-foreground)'} 
                />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{type?.label}</h4>
                <p className="text-sm text-muted-foreground mt-1">{type?.description}</p>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selectedType === type?.id
                  ? 'border-current bg-current' :'border-muted-foreground'
              }`}>
                {selectedType === type?.id && (
                  <Icon name="Check" size={12} color="white" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserTypeSelector;