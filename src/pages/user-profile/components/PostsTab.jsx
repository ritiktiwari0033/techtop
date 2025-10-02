import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PostsTab = ({ posts }) => {
  const [selectedPost, setSelectedPost] = useState(null);

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000)?.toFixed(1) + 'k';
    }
    return num?.toString();
  };

  if (posts?.length === 0) {
    return (
      <div className="bg-card rounded-lg shadow-elevation-1 p-8 text-center">
        <Icon name="FileText" size={48} className="mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-heading font-medium text-foreground mb-2">No posts yet</h3>
        <p className="text-muted-foreground">This user hasn't shared any posts yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts?.map((post) => (
        <div key={post?.id} className="bg-card rounded-lg shadow-elevation-1 p-6">
          {/* Post Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src={post?.author?.avatar}
                  alt={post?.author?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{post?.author?.name}</h4>
                <p className="text-sm text-muted-foreground">{formatDate(post?.createdAt)}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <Icon name="MoreHorizontal" size={20} />
            </Button>
          </div>

          {/* Post Content */}
          <div className="mb-4">
            <p className="text-foreground mb-3">{post?.content}</p>
            
            {post?.media && (
              <div className="rounded-lg overflow-hidden">
                {post?.media?.type === 'image' && (
                  <Image
                    src={post?.media?.url}
                    alt="Post media"
                    className="w-full h-64 object-cover"
                  />
                )}
                {post?.media?.type === 'video' && (
                  <div className="relative bg-black rounded-lg">
                    <video
                      src={post?.media?.url}
                      controls
                      className="w-full h-64 object-cover"
                      poster={post?.media?.thumbnail}
                    />
                  </div>
                )}
              </div>
            )}

            {post?.tags && post?.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {post?.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-accent/10 text-accent px-2 py-1 rounded-md text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Post Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Icon name="Heart" size={18} />
                <span className="text-sm">{formatNumber(post?.likes)}</span>
              </button>
              <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Icon name="MessageCircle" size={18} />
                <span className="text-sm">{formatNumber(post?.comments)}</span>
              </button>
              <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Icon name="Share" size={18} />
                <span className="text-sm">{formatNumber(post?.shares)}</span>
              </button>
            </div>
            <button className="text-muted-foreground hover:text-primary transition-colors">
              <Icon name="Bookmark" size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostsTab;