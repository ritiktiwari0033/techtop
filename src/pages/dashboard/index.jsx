import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PostCard from './components/PostCard';
import TopRatedCard from './components/TopRatedCard';
import QuickActions from './components/QuickActions';
import NotificationPanel from './components/NotificationPanel';
import StatsOverview from './components/StatsOverview';
import FeedSkeleton from './components/FeedSkeleton';

const Dashboard = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [topRatedUsers, setTopRatedUsers] = useState([]);
  const [userStats, setUserStats] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  // Mock data for posts
  const mockPosts = [
    {
      id: 1,
      author: {
        id: 'user1',
        name: 'Dr. Sarah Johnson',
        role: 'Mathematics Teacher',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        verified: true
      },
      content: `Just finished teaching a fascinating lesson on calculus derivatives! The way students' faces light up when they finally understand the concept is what makes teaching so rewarding. \n\nRemember: Practice makes perfect, but understanding makes it permanent. 📚✨`,
      media: {
        type: 'image',url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop',thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=300&h=200&fit=crop'
      },
      audioTrack: {
        title: 'Study Focus Music',artist: 'Educational Sounds',url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav'
      },
      likes: 127,
      shares: 23,
      timestamp: new Date(Date.now() - 1800000),
      isLiked: false,
      comments: [
        {
          id: 'c1',
          author: {
            name: 'Michael Chen',avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
          },
          content: 'Thank you for making calculus so approachable! Your teaching methods are amazing.',
          timestamp: new Date(Date.now() - 900000)
        },
        {
          id: 'c2',
          author: {
            name: 'Emma Wilson',avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
          },
          content: 'Could you share more resources on this topic?',
          timestamp: new Date(Date.now() - 600000)
        }
      ]
    },
    {
      id: 2,
      author: {
        id: 'user2',name: 'TechVidya Institute',role: 'Educational Organization',avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=150&fit=crop',
        verified: true
      },
      content: `🚀 Exciting news! We're launching our new AI & Machine Learning course next month. \n\nEarly bird registration is now open with 30% discount. Perfect for students looking to dive into the future of technology! \n\n#MachineLearning #AI #Education #TechCareers`,
      media: {
        type: 'video',
        url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop'
      },
      likes: 89,
      shares: 45,
      timestamp: new Date(Date.now() - 3600000),
      isLiked: true,
      comments: [
        {
          id: 'c3',
          author: {
            name: 'Alex Rodriguez',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          },
          content: 'This looks amazing! When does the course start?',
          timestamp: new Date(Date.now() - 1800000)
        }
      ]
    },
    {
      id: 3,
      author: {
        id: 'user3',
        name: 'James Miller',
        role: 'Computer Science Student',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
        verified: false
      },
      content: `Just completed my first React project! 🎉 \n\nBuilding a task management app taught me so much about component lifecycle, state management, and hooks. The learning curve was steep but totally worth it. \n\nSpecial thanks to all the teachers on this platform who answered my countless questions! 🙏`,
      media: {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop'
      },
      likes: 156,
      shares: 12,
      timestamp: new Date(Date.now() - 7200000),
      isLiked: false,
      comments: []
    }
  ];

  // Mock data for top-rated users
  const mockTopRatedUsers = [
    {
      id: 'top1',
      name: 'Dr. Emily Rodriguez',
      role: 'Teacher',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      verified: true,
      score: 2847,
      followers: 1234,
      specialization: 'Physics & Advanced Mathematics',
      isFollowing: false
    },
    {
      id: 'top2',
      name: 'Cambridge Academy',
      role: 'Organization',
      avatar: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=150&h=150&fit=crop',
      verified: true,
      score: 2156,
      followers: 5678,
      specialization: 'STEM Education & Research',
      isFollowing: true
    },
    {
      id: 'top3',
      name: 'Prof. David Kim',
      role: 'Teacher',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      verified: true,
      score: 1923,
      followers: 892,
      specialization: 'Computer Science & Programming',
      isFollowing: false
    },
    {
      id: 'top4',
      name: 'Lisa Thompson',
      role: 'Teacher',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      verified: true,
      score: 1756,
      followers: 654,
      specialization: 'English Literature & Creative Writing',
      isFollowing: false
    }
  ];

  // Mock user stats
  const mockUserStats = {
    followers: 342,
    following: 89,
    posts: 23,
    score: 156
  };

  // Simulate loading posts
  useEffect(() => {
    const loadPosts = async () => {
      setIsLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setPosts(mockPosts);
      setTopRatedUsers(mockTopRatedUsers);
      setUserStats(mockUserStats);
      setIsLoading(false);
    };

    loadPosts();
  }, []);

  // Infinite scroll handler
  const handleScroll = useCallback(() => {
    if (window.innerHeight + document.documentElement?.scrollTop !== document.documentElement?.offsetHeight || isLoading) {
      return;
    }
    
    if (hasMore && page < 3) { // Limit to 3 pages for demo
      setPage(prev => prev + 1);
      // Simulate loading more posts
      setTimeout(() => {
        setPosts(prev => [...prev, ...mockPosts?.map(post => ({ ...post, id: post?.id + page * 10 }))]);
      }, 1000);
    } else {
      setHasMore(false);
    }
  }, [isLoading, hasMore, page]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Post interaction handlers
  const handleLike = (postId, isLiked) => {
    setPosts(prev => 
      prev?.map(post => 
        post?.id === postId 
          ? { ...post, isLiked, likes: isLiked ? post?.likes + 1 : post?.likes - 1 }
          : post
      )
    );
  };

  const handleComment = (postId, commentText) => {
    const newComment = {
      id: `c${Date.now()}`,
      author: {
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      },
      content: commentText,
      timestamp: new Date()
    };

    setPosts(prev => 
      prev?.map(post => 
        post?.id === postId 
          ? { ...post, comments: [...(post?.comments || []), newComment] }
          : post
      )
    );
  };

  const handleShare = (postId) => {
    console.log('Sharing post:', postId);
    // Implement share functionality
  };

  const handleUserClick = (userId) => {
    navigate('/user-profile', { state: { userId } });
  };

  const handleViewProfile = (userId) => {
    navigate('/user-profile', { state: { userId } });
  };

  const handleFollow = (userId) => {
    setTopRatedUsers(prev => 
      prev?.map(user => 
        user?.id === userId 
          ? { 
              ...user, 
              isFollowing: !user?.isFollowing,
              followers: user?.isFollowing ? user?.followers - 1 : user?.followers + 1
            }
          : user
      )
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Stats Overview */}
            <StatsOverview stats={userStats} />
            
            {/* Quick Actions */}
            <QuickActions />
            
            {/* Posts Feed */}
            <div className="space-y-4">
              <h2 className="font-heading font-semibold text-foreground text-xl">Your Feed</h2>
              
              {isLoading && posts?.length === 0 ? (
                <FeedSkeleton count={3} />
              ) : (
                <>
                  {posts?.map((post) => (
                    <PostCard
                      key={post?.id}
                      post={post}
                      onLike={handleLike}
                      onComment={handleComment}
                      onShare={handleShare}
                      onUserClick={handleUserClick}
                    />
                  ))}
                  
                  {isLoading && posts?.length > 0 && (
                    <FeedSkeleton count={1} />
                  )}
                  
                  {!hasMore && (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">You've reached the end of your feed</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Top Rated Users */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-heading font-semibold text-foreground mb-4">Top Rated Educators</h2>
              <div className="space-y-4">
                {topRatedUsers?.map((user) => (
                  <TopRatedCard
                    key={user?.id}
                    user={user}
                    onViewProfile={handleViewProfile}
                    onFollow={handleFollow}
                  />
                ))}
              </div>
            </div>

            {/* Notifications Panel */}
            <NotificationPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;