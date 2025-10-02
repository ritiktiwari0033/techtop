import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProfileHeader from './components/ProfileHeader';
import ProfileTabs from './components/ProfileTabs';
import PostsTab from './components/PostsTab';
import QuestionsTab from './components/QuestionsTab';
import AboutTab from './components/AboutTab';
import ActivityTab from './components/ActivityTab';
import EditProfileModal from './components/EditProfileModal';

const UserProfile = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock current user ID for demo
  const currentUserId = "user-1";
  const isOwnProfile = !userId || userId === currentUserId;

  // Mock user data
  const mockUser = {
    id: isOwnProfile ? currentUserId : userId || "user-2",
    name: isOwnProfile ? "John Doe" : "Sarah Johnson",
    title: isOwnProfile ? "Senior Mathematics Teacher" : "Physics Professor",
    role: isOwnProfile ? "teacher" : "teacher",
    avatar: isOwnProfile 
      ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
      : "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    bio: isOwnProfile 
      ? "Passionate mathematics educator with 10+ years of experience helping students excel in algebra, calculus, and statistics. I believe every student can master math with the right approach and support." :"Dedicated physics professor specializing in quantum mechanics and theoretical physics. Love making complex concepts accessible to students through interactive demonstrations and real-world applications.",
    location: isOwnProfile ? "New York, NY" : "Boston, MA",
    email: isOwnProfile ? "john.doe@email.com" : "sarah.johnson@email.com",
    phone: isOwnProfile ? "+1 (555) 123-4567" : "+1 (555) 987-6543",
    birthDate: isOwnProfile ? "1985-03-15" : "1982-07-22",
    joinedAt: isOwnProfile ? "2020-01-15" : "2019-09-10",
    isVerified: true,
    isFollowing: !isOwnProfile,
    posts: isOwnProfile ? 156 : 89,
    followers: isOwnProfile ? 2847 : 1523,
    following: isOwnProfile ? 342 : 267,
    score: isOwnProfile ? 1250 : 890,
    answeredQuestions: isOwnProfile ? 89 : 45,
    certifications: [
      "Certified Mathematics Educator",
      "Advanced Teaching Methods",
      "Educational Technology Specialist"
    ],
    education: [
      {
        degree: "Master of Education in Mathematics",
        institution: "Columbia University",
        year: "2010-2012",
        description: "Specialized in advanced mathematical pedagogy and curriculum development"
      },
      {
        degree: "Bachelor of Science in Mathematics",
        institution: "New York University",
        year: "2006-2010",
        description: "Graduated Magna Cum Laude with focus on pure mathematics"
      }
    ],
    experience: [
      {
        position: "Senior Mathematics Teacher",
        company: "Lincoln High School",
        duration: "2015 - Present",
        description: "Lead mathematics department, develop curriculum, mentor junior teachers"
      },
      {
        position: "Mathematics Teacher",
        company: "Roosevelt Middle School",
        duration: "2012 - 2015",
        description: "Taught algebra and geometry to middle school students"
      }
    ],
    skills: [
      "Mathematics Education",
      "Curriculum Development",
      "Student Assessment",
      "Educational Technology",
      "Classroom Management",
      "Statistical Analysis"
    ],
    subjects: [
      "Algebra",
      "Calculus",
      "Statistics",
      "Geometry",
      "Trigonometry"
    ],
    socialLinks: {
      website: "https://johndoe-math.com",
      linkedin: "https://linkedin.com/in/johndoe",
      twitter: "https://twitter.com/johndoe_math",
      github: "https://github.com/johndoe"
    },
    scoreBreakdown: {
      "Mathematics": 450,
      "Statistics": 320,
      "Algebra": 280,
      "Calculus": 200
    },
    isPublicProfile: true,
    allowMessages: true,
    showEmail: false
  };

  const mockPosts = [
    {
      id: 1,
      author: {
        name: mockUser?.name,
        avatar: mockUser?.avatar
      },
      content: `Just finished creating a new interactive lesson on quadratic equations! 📊 The visual approach really helps students understand the relationship between the algebraic form and the graph.\n\nKey insights from today's class:\n• Visual representations make abstract concepts concrete\n• Students engage more when they can manipulate variables\n• Real-world applications increase retention\n\nWhat teaching methods work best for your students? #MathEducation #Teaching`,
      media: {
        type: 'image',url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop'
      },
      tags: ['MathEducation', 'Teaching', 'QuadraticEquations'],
      likes: 234,
      comments: 45,
      shares: 12,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
      id: 2,
      author: {
        name: mockUser?.name,
        avatar: mockUser?.avatar
      },
      content: `Excited to share that three of my students just qualified for the state mathematics competition! 🏆 Their dedication and hard work over the past months has been incredible to witness.\n\nProud teacher moment! These achievements remind me why I love what I do. Every student has the potential to excel when given the right support and encouragement.`,
      likes: 189,
      comments: 32,
      shares: 8,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    {
      id: 3,
      author: {
        name: mockUser?.name,
        avatar: mockUser?.avatar
      },
      content: `New blog post is live! "5 Common Mistakes Students Make in Calculus and How to Avoid Them" 📝\n\nBased on my 10+ years of teaching experience, I've identified the most frequent stumbling blocks and practical solutions. Link in bio!\n\n#Calculus #MathTips #StudentSuccess`,
      media: {
        type: 'video',
        url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&h=400&fit=crop'
      },
      tags: ['Calculus', 'MathTips', 'StudentSuccess'],
      likes: 156,
      comments: 28,
      shares: 15,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    }
  ];

  const mockQuestions = [
    {
      id: 1,
      title: "How to solve quadratic equations using the quadratic formula?",
      question: "I\'m struggling with understanding when and how to use the quadratic formula. Can someone explain the steps clearly with an example?",
      subject: "Mathematics",
      answer: `The quadratic formula is used when you have an equation in the form ax² + bx + c = 0. Here's how to use it:\n\n1. Identify the coefficients a, b, and c\n2. Substitute into the formula: x = (-b ± √(b² - 4ac)) / 2a\n3. Calculate the discriminant (b² - 4ac)\n4. Solve for both possible values of x\n\nExample: For x² - 5x + 6 = 0\na = 1, b = -5, c = 6\nx = (5 ± √(25 - 24)) / 2 = (5 ± 1) / 2\nSo x = 3 or x = 2`,
      scoreEarned: 8,
      upvotes: 45,
      comments: 12,
      views: 234,
      answeredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: 2,
      title: "What's the difference between mean, median, and mode?",question: "I keep getting confused between these three measures of central tendency. When should I use each one?",subject: "Statistics",
      answer: `Great question! These are the three main measures of central tendency:\n\n**Mean**: The average of all values. Add all numbers and divide by count.\n- Use when: Data is normally distributed without extreme outliers\n- Example: Test scores 85, 90, 88, 92, 95 → Mean = 90\n\n**Median**: The middle value when data is arranged in order.\n- Use when: Data has outliers or is skewed\n- Example: Salaries $30k, $35k, $40k, $45k, $200k → Median = $40k\n\n**Mode**: The most frequently occurring value.\n- Use when: Looking for the most common occurrence\n- Example: Shoe sizes 7, 8, 8, 9, 8, 10 → Mode = 8`,
      scoreEarned: 10,
      upvotes: 67,
      comments: 18,
      views: 456,
      answeredAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    },
    {
      id: 3,
      title: "How do I find the derivative of composite functions?",question: "I\'m learning about the chain rule but I\'m having trouble applying it to complex composite functions.",
      subject: "Calculus",
      answer: `The chain rule is essential for differentiating composite functions. Here's the step-by-step approach:\n\n**Chain Rule Formula**: If y = f(g(x)), then dy/dx = f'(g(x)) × g'(x)\n\n**Steps**:\n1. Identify the outer function f and inner function g\n2. Find the derivative of the outer function\n3. Find the derivative of the inner function\n4. Multiply them together\n\n**Example**: y = (3x² + 1)⁵\n- Outer function: f(u) = u⁵, so f'(u) = 5u⁴\n- Inner function: g(x) = 3x² + 1, so g'(x) = 6x\n- Result: dy/dx = 5(3x² + 1)⁴ × 6x = 30x(3x² + 1)⁴`,
      scoreEarned: 9,
      upvotes: 52,
      comments: 15,
      views: 378,
      answeredAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    }
  ];

  const mockActivities = [
    {
      id: 1,
      type: 'answer',
      subject: 'Mathematics',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      scoreEarned: 8,
      preview: {
        type: 'question',
        title: 'How to solve quadratic equations using the quadratic formula?',
        subject: 'Mathematics'
      },
      engagement: {
        likes: 45,
        comments: 12,
        shares: 3
      }
    },
    {
      id: 2,
      type: 'post',
      content: 'Just finished creating a new interactive lesson on quadratic equations! The visual approach really helps students understand...',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      preview: {
        type: 'image',
        url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=100&h=100&fit=crop'
      },
      engagement: {
        likes: 234,
        comments: 45,
        shares: 12
      }
    },
    {
      id: 3,
      type: 'achievement',
      achievement: 'Top Contributor',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      scoreEarned: 50
    },
    {
      id: 4,
      type: 'follow',
      targetUser: 'Dr. Emily Chen',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: 5,
      type: 'like',
      targetUser: 'Michael Rodriguez',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
      id: 6,
      type: 'comment',
      targetUser: 'Lisa Wang',
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      preview: {
        type: 'text',
        content: 'Great explanation! This really helped clarify the concept for me.'
      }
    }
  ];

  useEffect(() => {
    // Simulate loading user data
    const loadUserData = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUser(mockUser);
      } catch (error) {
        console.error('Error loading user data:', error);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [userId, navigate]);

  const handleFollow = (isFollowing) => {
    console.log('Follow action:', isFollowing);
    // Handle follow/unfollow logic
  };

  const handleMessage = () => {
    console.log('Message user');
    // Navigate to messaging or open chat
  };

  const handleEditProfile = () => {
    setIsEditModalOpen(true);
  };

  const handleSaveProfile = (updatedUser) => {
    setUser(updatedUser);
    console.log('Profile updated:', updatedUser);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'posts':
        return <PostsTab posts={mockPosts} />;
      case 'questions':
        return <QuestionsTab questions={mockQuestions} />;
      case 'about':
        return <AboutTab user={user} />;
      case 'activity':
        return <ActivityTab activities={mockActivities} />;
      default:
        return <PostsTab posts={mockPosts} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="bg-card rounded-lg p-6">
              <div className="flex items-center gap-6">
                <div className="w-32 h-32 bg-muted rounded-full" />
                <div className="flex-1 space-y-4">
                  <div className="h-8 bg-muted rounded w-1/3" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                  <div className="h-4 bg-muted rounded w-2/3" />
                </div>
              </div>
            </div>
            <div className="bg-card rounded-lg p-6">
              <div className="flex space-x-8 border-b">
                {[1, 2, 3, 4]?.map((i) => (
                  <div key={i} className="h-12 w-20 bg-muted rounded" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-heading font-bold text-foreground mb-4">User not found</h1>
          <p className="text-muted-foreground">The user profile you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <ProfileHeader
          user={user}
          isOwnProfile={isOwnProfile}
          onFollow={handleFollow}
          onMessage={handleMessage}
          onEdit={handleEditProfile}
        />

        <ProfileTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          user={user}
        />

        {renderTabContent()}
      </div>

      <EditProfileModal
        user={user}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveProfile}
      />

      {/* Mobile bottom padding for navigation */}
      <div className="h-20 md:hidden" />
    </div>
  );
};

export default UserProfile;