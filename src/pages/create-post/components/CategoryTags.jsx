import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CategoryTags = ({ selectedCategories, setSelectedCategories, selectedSubjects, setSelectedSubjects }) => {
  const [customTag, setCustomTag] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const categories = [
    { id: 'question', label: 'Question', icon: 'HelpCircle', color: 'bg-blue-100 text-blue-700' },
    { id: 'tutorial', label: 'Tutorial', icon: 'BookOpen', color: 'bg-green-100 text-green-700' },
    { id: 'discussion', label: 'Discussion', icon: 'MessageSquare', color: 'bg-purple-100 text-purple-700' },
    { id: 'announcement', label: 'Announcement', icon: 'Megaphone', color: 'bg-orange-100 text-orange-700' },
    { id: 'resource', label: 'Resource', icon: 'FileText', color: 'bg-indigo-100 text-indigo-700' },
    { id: 'achievement', label: 'Achievement', icon: 'Trophy', color: 'bg-yellow-100 text-yellow-700' }
  ];

  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
    'English', 'History', 'Geography', 'Economics', 'Psychology',
    'Art', 'Music', 'Physical Education', 'Philosophy', 'Sociology'
  ];

  const toggleCategory = (categoryId) => {
    setSelectedCategories(prev => 
      prev?.includes(categoryId)
        ? prev?.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleSubject = (subject) => {
    setSelectedSubjects(prev => 
      prev?.includes(subject)
        ? prev?.filter(s => s !== subject)
        : [...prev, subject]
    );
  };

  const addCustomTag = () => {
    if (customTag?.trim() && !selectedSubjects?.includes(customTag?.trim())) {
      setSelectedSubjects(prev => [...prev, customTag?.trim()]);
      setCustomTag('');
      setShowCustomInput(false);
    }
  };

  const removeSubject = (subject) => {
    setSelectedSubjects(prev => prev?.filter(s => s !== subject));
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="font-heading font-medium text-foreground mb-4">Categories & Tags</h3>
      {/* Post Categories */}
      <div className="mb-6">
        <h4 className="font-medium text-foreground mb-3">Post Type</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => toggleCategory(category?.id)}
              className={`p-3 rounded-lg border transition-all ${
                selectedCategories?.includes(category?.id)
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  selectedCategories?.includes(category?.id) ? category?.color : 'bg-muted'
                }`}>
                  <Icon name={category?.icon} size={16} />
                </div>
                <span className="font-medium text-foreground text-sm">{category?.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Subject Tags */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-foreground">Subject Tags</h4>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCustomInput(!showCustomInput)}
            iconName="Plus"
            iconPosition="left"
          >
            Add Custom
          </Button>
        </div>

        {/* Custom Tag Input */}
        {showCustomInput && (
          <div className="flex items-center space-x-2 mb-3">
            <Input
              type="text"
              placeholder="Enter custom subject tag"
              value={customTag}
              onChange={(e) => setCustomTag(e?.target?.value)}
              className="flex-1"
              onKeyPress={(e) => e?.key === 'Enter' && addCustomTag()}
            />
            <Button
              variant="default"
              size="sm"
              onClick={addCustomTag}
              disabled={!customTag?.trim()}
            >
              Add
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowCustomInput(false);
                setCustomTag('');
              }}
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        )}

        {/* Selected Subjects */}
        {selectedSubjects?.length > 0 && (
          <div className="mb-3">
            <p className="text-sm text-muted-foreground mb-2">Selected subjects:</p>
            <div className="flex flex-wrap gap-2">
              {selectedSubjects?.map((subject) => (
                <div
                  key={subject}
                  className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-sm"
                >
                  <span>{subject}</span>
                  <button
                    onClick={() => removeSubject(subject)}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Available Subjects */}
        <div>
          <p className="text-sm text-muted-foreground mb-2">Popular subjects:</p>
          <div className="flex flex-wrap gap-2">
            {subjects?.filter(subject => !selectedSubjects?.includes(subject))?.map((subject) => (
                <button
                  key={subject}
                  onClick={() => toggleSubject(subject)}
                  className="px-3 py-1 text-sm border border-border rounded-md hover:border-primary/50 hover:bg-muted/50 transition-colors text-foreground"
                >
                  {subject}
                </button>
              ))}
          </div>
        </div>
      </div>
      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-muted-foreground mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <p className="font-medium mb-1">Tagging Tips:</p>
            <ul className="space-y-1 text-xs">
              <li>• Choose relevant categories to help users find your content</li>
              <li>• Add subject tags to reach students and teachers in specific areas</li>
              <li>• Use 2-5 tags for optimal discoverability</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryTags;