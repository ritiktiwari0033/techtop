import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const QuestionCard = ({ question, onVote, onBookmark, currentUser }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [userVote, setUserVote] = useState(question?.userVote || null);
  const [bookmarked, setBookmarked] = useState(question?.isBookmarked || false);

  const handleVote = (voteType) => {
    const newVote = userVote === voteType ? null : voteType;
    setUserVote(newVote);
    onVote(question?.id, newVote);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    onBookmark(question?.id, !bookmarked);
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'text-error bg-error/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'low': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getSubjectColor = (subject) => {
    const colors = {
      'Mathematics': 'bg-blue-100 text-blue-800',
      'Physics': 'bg-purple-100 text-purple-800',
      'Chemistry': 'bg-green-100 text-green-800',
      'Biology': 'bg-emerald-100 text-emerald-800',
      'English': 'bg-orange-100 text-orange-800',
      'History': 'bg-amber-100 text-amber-800',
      'Geography': 'bg-cyan-100 text-cyan-800',
      'Computer Science': 'bg-indigo-100 text-indigo-800'
    };
    return colors?.[subject] || 'bg-gray-100 text-gray-800';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const questionTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - questionTime) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-elevation-2 transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Link to={`/user-profile/${question?.author?.id}`} className="flex-shrink-0">
            <Image
              src={question?.author?.avatar}
              alt={question?.author?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </Link>
          <div>
            <Link 
              to={`/user-profile/${question?.author?.id}`}
              className="font-medium text-foreground hover:text-primary transition-colors"
            >
              {question?.author?.name}
            </Link>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span className="capitalize">{question?.author?.role}</span>
              <span>•</span>
              <span>{formatTimeAgo(question?.timestamp)}</span>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBookmark}
          className={bookmarked ? 'text-accent' : 'text-muted-foreground'}
        >
          <Icon name={bookmarked ? 'Bookmark' : 'BookmarkPlus'} size={18} />
        </Button>
      </div>
      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSubjectColor(question?.subject)}`}>
          {question?.subject}
        </span>
        <span className="px-2 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
          Grade {question?.gradeLevel}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(question?.urgency)}`}>
          {question?.urgency} priority
        </span>
        {question?.tags?.map((tag, index) => (
          <span key={index} className="px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
            #{tag}
          </span>
        ))}
      </div>
      {/* Question Title */}
      <h3 className="text-lg font-heading font-semibold text-foreground mb-2 line-clamp-2">
        {question?.title}
      </h3>
      {/* Question Content */}
      <div className="text-muted-foreground mb-4">
        <p className={`${isExpanded ? '' : 'line-clamp-3'}`}>
          {question?.content}
        </p>
        {question?.content?.length > 200 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 p-0 h-auto text-primary hover:text-primary/80"
          >
            {isExpanded ? 'Show less' : 'Show more'}
          </Button>
        )}
      </div>
      {/* Question Image */}
      {question?.image && (
        <div className="mb-4 rounded-lg overflow-hidden">
          <Image
            src={question?.image}
            alt="Question attachment"
            className="w-full h-48 object-cover"
          />
        </div>
      )}
      {/* Stats and Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-6">
          {/* Voting */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleVote('up')}
              className={`p-1 ${userVote === 'up' ? 'text-success' : 'text-muted-foreground hover:text-success'}`}
            >
              <Icon name="ChevronUp" size={18} />
            </Button>
            <span className="text-sm font-medium text-foreground min-w-[20px] text-center">
              {question?.votes}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleVote('down')}
              className={`p-1 ${userVote === 'down' ? 'text-error' : 'text-muted-foreground hover:text-error'}`}
            >
              <Icon name="ChevronDown" size={18} />
            </Button>
          </div>

          {/* Answers Count */}
          <div className="flex items-center space-x-1 text-muted-foreground">
            <Icon name="MessageCircle" size={16} />
            <span className="text-sm">{question?.answerCount} answers</span>
          </div>

          {/* Views Count */}
          <div className="flex items-center space-x-1 text-muted-foreground">
            <Icon name="Eye" size={16} />
            <span className="text-sm">{question?.views} views</span>
          </div>
        </div>

        {/* Answer Button */}
        {(currentUser?.role === 'teacher' || currentUser?.role === 'organization') && (
          <Button
            variant="outline"
            size="sm"
            iconName="MessageSquare"
            iconPosition="left"
            onClick={() => console.log('Answer question:', question?.id)}
          >
            Answer
          </Button>
        )}
      </div>
      {/* Top Answer Preview */}
      {question?.topAnswer && (
        <div className="mt-4 pt-4 border-t border-border bg-muted/30 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Image
              src={question?.topAnswer?.author?.avatar}
              alt={question?.topAnswer?.author?.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-sm font-medium text-foreground">
              {question?.topAnswer?.author?.name}
            </span>
            <div className="flex items-center space-x-1 text-success">
              <Icon name="Award" size={14} />
              <span className="text-sm font-medium">{question?.topAnswer?.score} pts</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {question?.topAnswer?.content}
          </p>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;