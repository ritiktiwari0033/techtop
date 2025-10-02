import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuestionsTab = ({ questions }) => {
  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getSubjectColor = (subject) => {
    const colors = {
      'Mathematics': 'bg-blue-100 text-blue-800',
      'Physics': 'bg-green-100 text-green-800',
      'Chemistry': 'bg-purple-100 text-purple-800',
      'Biology': 'bg-red-100 text-red-800',
      'Computer Science': 'bg-indigo-100 text-indigo-800',
      'English': 'bg-yellow-100 text-yellow-800',
      'History': 'bg-orange-100 text-orange-800'
    };
    return colors?.[subject] || 'bg-gray-100 text-gray-800';
  };

  if (questions?.length === 0) {
    return (
      <div className="bg-card rounded-lg shadow-elevation-1 p-8 text-center">
        <Icon name="MessageCircleQuestion" size={48} className="mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-heading font-medium text-foreground mb-2">No Q&A activity</h3>
        <p className="text-muted-foreground">This user hasn't answered any questions yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {questions?.map((question) => (
        <div key={question?.id} className="bg-card rounded-lg shadow-elevation-1 p-6">
          {/* Question Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium ${getSubjectColor(question?.subject)}`}>
                  {question?.subject}
                </span>
                <span className="text-sm text-muted-foreground">{formatDate(question?.answeredAt)}</span>
              </div>
              <h3 className="text-lg font-heading font-medium text-foreground mb-2">{question?.title}</h3>
              <p className="text-muted-foreground text-sm">{question?.question}</p>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-1 rounded-md">
                <Icon name="Award" size={14} />
                <span className="text-sm font-medium">+{question?.scoreEarned}</span>
              </div>
            </div>
          </div>

          {/* Answer */}
          <div className="bg-muted/30 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="MessageSquare" size={16} className="text-primary" />
              <span className="text-sm font-medium text-primary">Your Answer</span>
            </div>
            <p className="text-foreground">{question?.answer}</p>
          </div>

          {/* Question Stats */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Icon name="ThumbsUp" size={16} />
                <span className="text-sm">{question?.upvotes}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Icon name="MessageCircle" size={16} />
                <span className="text-sm">{question?.comments}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Icon name="Eye" size={16} />
                <span className="text-sm">{question?.views}</span>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              View Full Question
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionsTab;