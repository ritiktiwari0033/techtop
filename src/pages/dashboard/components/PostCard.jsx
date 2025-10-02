import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PostCard = ({ post, onLike, onComment, onShare, onUserClick }) => {
  const [isLiked, setIsLiked] = useState(post?.isLiked || false);
  const [likeCount, setLikeCount] = useState(post?.likes || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleLike = () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikeCount(prev => newLikedState ? prev + 1 : prev - 1);
    onLike?.(post?.id, newLikedState);
  };

  const handleComment = () => {
    if (commentText?.trim()) {
      onComment?.(post?.id, commentText);
      setCommentText('');
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - postTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-elevation-1 p-6 mb-4">
      {/* Post Header */}
      <div className="flex items-center space-x-3 mb-4">
        <button 
          onClick={() => onUserClick?.(post?.author?.id)}
          className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
            <Image 
              src={post?.author?.avatar} 
              alt={post?.author?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left">
            <h3 className="font-heading font-semibold text-foreground">{post?.author?.name}</h3>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>{post?.author?.role}</span>
              {post?.author?.verified && (
                <Icon name="BadgeCheck" size={16} className="text-primary" />
              )}
              <span>•</span>
              <span>{formatTimeAgo(post?.timestamp)}</span>
            </div>
          </div>
        </button>
      </div>
      {/* Post Content */}
      <div className="mb-4">
        <p className="text-foreground leading-relaxed mb-3">{post?.content}</p>
        
        {/* Media Content */}
        {post?.media && (
          <div className="rounded-lg overflow-hidden bg-muted">
            {post?.media?.type === 'image' && (
              <Image 
                src={post?.media?.url} 
                alt="Post media"
                className="w-full h-auto max-h-96 object-cover"
              />
            )}
            {post?.media?.type === 'video' && (
              <video 
                controls 
                className="w-full h-auto max-h-96"
                poster={post?.media?.thumbnail}
              >
                <source src={post?.media?.url} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        )}

        {/* Audio Track */}
        {post?.audioTrack && (
          <div className="mt-3 p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Music" size={20} className="text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{post?.audioTrack?.title}</p>
                <p className="text-xs text-muted-foreground">{post?.audioTrack?.artist}</p>
              </div>
              <audio controls className="h-8">
                <source src={post?.audioTrack?.url} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          </div>
        )}
      </div>
      {/* Engagement Stats */}
      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3 pb-3 border-b border-border">
        <span>{likeCount} likes</span>
        <span>{post?.comments?.length || 0} comments</span>
        <span>{post?.shares || 0} shares</span>
      </div>
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`${isLiked ? 'text-error' : 'text-muted-foreground'} hover:text-error`}
          >
            <Icon name={isLiked ? "Heart" : "Heart"} size={18} className={isLiked ? "fill-current" : ""} />
            <span className="ml-1">Like</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowComments(!showComments)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="MessageCircle" size={18} />
            <span className="ml-1">Comment</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onShare?.(post?.id)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="Share" size={18} />
            <span className="ml-1">Share</span>
          </Button>
        </div>
      </div>
      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-border">
          {/* Add Comment */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <Icon name="User" size={16} color="white" />
            </div>
            <div className="flex-1 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e?.target?.value)}
                className="flex-1 px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                onKeyPress={(e) => e?.key === 'Enter' && handleComment()}
              />
              <Button
                size="sm"
                onClick={handleComment}
                disabled={!commentText?.trim()}
              >
                Post
              </Button>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-3">
            {post?.comments?.map((comment) => (
              <div key={comment?.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-muted">
                  <Image 
                    src={comment?.author?.avatar} 
                    alt={comment?.author?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="bg-muted rounded-lg px-3 py-2">
                    <p className="text-sm font-medium text-foreground">{comment?.author?.name}</p>
                    <p className="text-sm text-foreground">{comment?.content}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{formatTimeAgo(comment?.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;