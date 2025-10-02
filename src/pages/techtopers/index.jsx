import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import LeaderboardTabs from './components/LeaderboardTabs';
import OrganizationCard from './components/OrganizationCard';
import TeacherCard from './components/TeacherCard';
import FilterPanel from './components/FilterPanel';
import SpotlightSection from './components/SpotlightSection';
import LoadingSkeleton from './components/LoadingSkeleton';

const Techtopers = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('organizations');
  const [organizations, setOrganizations] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [filters, setFilters] = useState({
    subject: 'all',
    region: 'all',
    period: 'all-time'
  });
  const [isLoading, setIsLoading] = useState(true);
  const [spotlight, setSpotlight] = useState(null);

  // Mock data for top organizations
  const mockOrganizations = [
    {
      id: 'org1',
      name: 'MIT OpenCourseWare',
      avatar: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=150&h=150&fit=crop',
      verified: true,
      score: 8945,
      followers: 125000,
      answeredQuestions: 2847,
      type: 'University',
      specialization: 'Computer Science & Engineering',
      scoreChange: '+245',
      rank: 1,
      region: 'North America',
      achievements: ['Top Contributor', 'Research Leader', 'Innovation Award']
    },
    {
      id: 'org2',
      name: 'Khan Academy',
      avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=150&fit=crop',
      verified: true,
      score: 8234,
      followers: 89300,
      answeredQuestions: 3421,
      type: 'Educational Platform',
      specialization: 'Mathematics & Sciences',
      scoreChange: '+189',
      rank: 2,
      region: 'Global',
      achievements: ['Education Pioneer', 'Community Builder']
    },
    {
      id: 'org3',
      name: 'Stanford Online',
      avatar: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150&h=150&fit=crop',
      verified: true,
      score: 7856,
      followers: 67890,
      answeredQuestions: 1923,
      type: 'University',
      specialization: 'AI & Machine Learning',
      scoreChange: '+156',
      rank: 3,
      region: 'North America',
      achievements: ['Tech Innovation', 'Research Excellence']
    },
    {
      id: 'org4',
      name: 'TechVidya Institute',
      avatar: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=150&h=150&fit=crop',
      verified: true,
      score: 6847,
      followers: 45230,
      answeredQuestions: 1654,
      type: 'Training Institute',
      specialization: 'Software Development & Programming',
      scoreChange: '+234',
      rank: 4,
      region: 'Asia',
      achievements: ['Rising Star', 'Industry Partner']
    },
    {
      id: 'org5',
      name: 'Cambridge Digital Learning',
      avatar: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=150&h=150&fit=crop',
      verified: true,
      score: 6234,
      followers: 38920,
      answeredQuestions: 1432,
      type: 'University',
      specialization: 'Digital Sciences & Technology',
      scoreChange: '+98',
      rank: 5,
      region: 'Europe',
      achievements: ['Academic Excellence', 'Global Reach']
    }
  ];

  // Mock data for top teachers
  const mockTeachers = [
    {
      id: 'teacher1',
      name: 'Dr. Sarah Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      verified: true,
      score: 9247,
      followers: 15640,
      answeredQuestions: 2834,
      subject: 'Advanced Physics & Mathematics',
      responseRate: 95,
      averageRating: 4.9,
      totalRatings: 1247,
      scoreChange: '+312',
      rank: 1,
      region: 'North America',
      achievements: ['Physics Master', 'Top Contributor', 'Mentor of the Year'],
      organization: 'MIT'
    },
    {
      id: 'teacher2',
      name: 'Prof. David Kim',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      verified: true,
      score: 8734,
      followers: 12890,
      answeredQuestions: 2456,
      subject: 'Computer Science & Programming',
      responseRate: 92,
      averageRating: 4.8,
      totalRatings: 987,
      scoreChange: '+234',
      rank: 2,
      region: 'Asia',
      achievements: ['Code Master', 'Algorithm Expert', 'Community Leader'],
      organization: 'Stanford University'
    },
    {
      id: 'teacher3',
      name: 'Dr. Emily Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      verified: true,
      score: 8234,
      followers: 11340,
      answeredQuestions: 2198,
      subject: 'Calculus & Advanced Mathematics',
      responseRate: 97,
      averageRating: 4.9,
      totalRatings: 834,
      scoreChange: '+198',
      rank: 3,
      region: 'North America',
      achievements: ['Math Wizard', 'Student Favorite', 'Excellence Award'],
      organization: 'Harvard University'
    },
    {
      id: 'teacher4',
      name: 'Prof. Lisa Thompson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      verified: true,
      score: 7856,
      followers: 9890,
      answeredQuestions: 1923,
      subject: 'English Literature & Creative Writing',
      responseRate: 89,
      averageRating: 4.7,
      totalRatings: 723,
      scoreChange: '+156',
      rank: 4,
      region: 'Europe',
      achievements: ['Literary Expert', 'Creative Mentor', 'Writing Coach'],
      organization: 'Oxford University'
    },
    {
      id: 'teacher5',
      name: 'Dr. Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      verified: true,
      score: 7234,
      followers: 8670,
      answeredQuestions: 1756,
      subject: 'Chemistry & Biochemistry',
      responseRate: 94,
      averageRating: 4.8,
      totalRatings: 612,
      scoreChange: '+123',
      rank: 5,
      region: 'Asia',
      achievements: ['Science Expert', 'Lab Mentor', 'Research Guide'],
      organization: 'Tokyo Institute'
    }
  ];

  // Spotlight data
  const mockSpotlight = {
    risingStars: [
      {
        id: 'rising1',
        name: 'Alex Rodriguez',
        type: 'teacher',
        scoreGrowth: '+450',
        achievement: 'Fastest Growing Educator This Month'
      },
      {
        id: 'rising2',
        name: 'TechBootcamp Pro',
        type: 'organization',
        scoreGrowth: '+680',
        achievement: 'Most Improved Organization'
      }
    ],
    milestones: [
      {
        id: 'milestone1',
        title: '10,000 Questions Answered',
        achiever: 'Dr. Sarah Rodriguez',
        type: 'teacher'
      },
      {
        id: 'milestone2',
        title: '100K Followers Reached',
        achiever: 'MIT OpenCourseWare',
        type: 'organization'
      }
    ]
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setOrganizations(mockOrganizations);
      setTeachers(mockTeachers);
      setSpotlight(mockSpotlight);
      setIsLoading(false);
    };

    loadData();
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleViewProfile = (id, type) => {
    navigate('/user-profile', { state: { userId: id, userType: type } });
  };

  const handleFollow = (id, type) => {
    if (type === 'organization') {
      setOrganizations(prev => 
        prev?.map(org => 
          org?.id === id 
            ? { 
                ...org, 
                isFollowing: !org?.isFollowing,
                followers: org?.isFollowing ? org?.followers - 1 : org?.followers + 1
              }
            : org
        )
      );
    } else {
      setTeachers(prev => 
        prev?.map(teacher => 
          teacher?.id === id 
            ? { 
                ...teacher, 
                isFollowing: !teacher?.isFollowing,
                followers: teacher?.isFollowing ? teacher?.followers - 1 : teacher?.followers + 1
              }
            : teacher
        )
      );
    }
  };

  const handleMessage = (id, type) => {
    console.log('Opening message for:', id, type);
    // Implement messaging functionality
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-heading font-bold text-foreground text-3xl lg:text-4xl mb-2">
            Techtopers 🏆
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover the highest-performing organizations and teachers in our educational community
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filter Panel */}
            <FilterPanel filters={filters} onFilterChange={handleFilterChange} />

            {/* Leaderboard Tabs */}
            <LeaderboardTabs activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Content Based on Active Tab */}
            <div className="mt-6">
              {isLoading ? (
                <LoadingSkeleton count={5} />
              ) : (
                <>
                  {activeTab === 'organizations' ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="font-heading font-semibold text-foreground text-xl">
                          Top Organizations
                        </h2>
                        <span className="text-sm text-muted-foreground">
                          {organizations?.length} organizations
                        </span>
                      </div>
                      {organizations?.map((org) => (
                        <OrganizationCard
                          key={org?.id}
                          organization={org}
                          onViewProfile={handleViewProfile}
                          onFollow={handleFollow}
                          onMessage={handleMessage}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="font-heading font-semibold text-foreground text-xl">
                          Top Teachers
                        </h2>
                        <span className="text-sm text-muted-foreground">
                          {teachers?.length} teachers
                        </span>
                      </div>
                      {teachers?.map((teacher) => (
                        <TeacherCard
                          key={teacher?.id}
                          teacher={teacher}
                          onViewProfile={handleViewProfile}
                          onFollow={handleFollow}
                          onMessage={handleMessage}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <SpotlightSection 
              spotlight={spotlight} 
              isLoading={isLoading}
              onViewProfile={handleViewProfile}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Techtopers;