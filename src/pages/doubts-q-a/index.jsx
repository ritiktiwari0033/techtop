import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Header from '../../components/ui/Header';
import QuestionCard from './components/QuestionCard';
import FilterPanel from './components/FilterPanel';
import QuestionModal from './components/QuestionModal';
import StatsCard from './components/StatsCard';
import TopContributors from './components/TopContributors';

const DoubtsQA = () => {
  const location = useLocation();
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [filters, setFilters] = useState({
    subjects: [],
    gradeLevel: [],
    status: [],
    urgency: [],
    sortBy: 'recent'
  });

  // Mock current user
  useEffect(() => {
    setCurrentUser({
      id: 1,
      name: "John Doe",
      role: "student",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    });
  }, []);

  // Mock questions data
  useEffect(() => {
    const mockQuestions = [
      {
        id: 1,
        title: "How do I solve quadratic equations using the quadratic formula?",
        content: `I'm having trouble understanding how to apply the quadratic formula to solve equations like ax² + bx + c = 0. I know the formula is x = (-b ± √(b²-4ac)) / 2a, but I keep making mistakes when substituting the values.\n\nFor example, with the equation 2x² - 5x + 2 = 0, I get confused about the signs and the order of operations. Can someone walk me through this step by step?`,
        subject: "Mathematics",
        gradeLevel: "Grade 9-10",
        urgency: "medium",
        tags: ["algebra", "quadratic", "formula"],
        author: {
          id: 2,
          name: "Sarah Johnson",
          role: "student",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
        },
        timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
        votes: 12,
        answerCount: 3,
        views: 45,
        userVote: null,
        isBookmarked: false,
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=300&fit=crop",
        topAnswer: {
          author: {
            name: "Dr. Michael Chen",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
          },
          content: "Let me break down the quadratic formula step by step. First, identify a=2, b=-5, c=2. Then substitute: x = (5 ± √(25-16)) / 4 = (5 ± 3) / 4...",
          score: 8
        }
      },
      {
        id: 2,
        title: "What's the difference between mitosis and meiosis?",
        content: `I'm studying cell division for my biology exam and I keep confusing mitosis and meiosis. I understand they're both types of cell division, but I can't remember which one produces gametes and which one is for growth and repair.\n\nCould someone explain the key differences in simple terms? Maybe with examples?`,
        subject: "Biology",gradeLevel: "Grade 11-12",urgency: "high",
        tags: ["cell-division", "genetics", "reproduction"],
        author: {
          id: 3,
          name: "Alex Rodriguez",role: "student",avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
        },
        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
        votes: 8,
        answerCount: 2,
        views: 32,
        userVote: "up",
        isBookmarked: true,
        topAnswer: {
          author: {
            name: "Prof. Lisa Wang",avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
          },
          content: "Great question! Mitosis produces two identical diploid cells for growth and repair, while meiosis produces four genetically different haploid gametes for reproduction...",
          score: 10
        }
      },
      {
        id: 3,
        title: "How do I balance chemical equations?",
        content: `I'm struggling with balancing chemical equations in my chemistry class. I understand that the number of atoms on each side must be equal, but I don't know where to start or what steps to follow.\n\nFor example, how would I balance: Fe + O₂ → Fe₂O₃?`,
        subject: "Chemistry",gradeLevel: "Grade 9-10",urgency: "low",
        tags: ["equations", "stoichiometry", "reactions"],
        author: {
          id: 4,
          name: "Emma Thompson",role: "student",avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
        },
        timestamp: new Date(Date.now() - 7200000), // 2 hours ago
        votes: 5,
        answerCount: 1,
        views: 28,
        userVote: null,
        isBookmarked: false
      },
      {
        id: 4,
        title: "What are Newton\'s three laws of motion with examples?",content: `I need help understanding Newton's three laws of motion for my physics test tomorrow. I know the basic statements but I'm having trouble applying them to real-world examples.\n\nCan someone explain each law with practical examples that I can easily remember?`,
        subject: "Physics",
        gradeLevel: "Grade 11-12",
        urgency: "high",
        tags: ["mechanics", "forces", "motion"],
        author: {
          id: 5,
          name: "David Kim",
          role: "student",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
        },
        timestamp: new Date(Date.now() - 10800000), // 3 hours ago
        votes: 15,
        answerCount: 4,
        views: 67,
        userVote: null,
        isBookmarked: false,
        image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=600&h=300&fit=crop"
      },
      {
        id: 5,
        title: "How do I write a compelling thesis statement?",
        content: `I'm working on an essay about climate change for my English class, but I'm struggling to write a strong thesis statement. My teacher says it should be specific and arguable, but I'm not sure what that means.\n\nCan someone help me understand what makes a good thesis statement and maybe give me some examples?`,
        subject: "English",
        gradeLevel: "Grade 11-12",
        urgency: "medium",
        tags: ["writing", "essays", "thesis"],
        author: {
          id: 6,
          name: "Jessica Brown",
          role: "student",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
        },
        timestamp: new Date(Date.now() - 14400000), // 4 hours ago
        votes: 3,
        answerCount: 0,
        views: 19,
        userVote: null,
        isBookmarked: false
      },
      {
        id: 6,
        title: "What caused World War I and how did it start?",
        content: `I'm studying World War I in my history class and I'm confused about all the different causes and how they led to the war actually starting. I know about the assassination of Archduke Franz Ferdinand, but there seem to be many other factors involved.\n\nCan someone explain the main causes and how they all connected to start the war?`,
        subject: "History",
        gradeLevel: "Grade 9-10",
        urgency: "low",
        tags: ["world-war", "causes", "europe"],
        author: {
          id: 7,
          name: "Michael Davis",
          role: "student",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
        },
        timestamp: new Date(Date.now() - 18000000), // 5 hours ago
        votes: 7,
        answerCount: 2,
        views: 41,
        userVote: null,
        isBookmarked: false
      }
    ];

    setQuestions(mockQuestions);
    setFilteredQuestions(mockQuestions);
    setLoading(false);
  }, []);

  // Mock top contributors data
  const topContributors = [
    {
      id: 101,
      name: "Dr. Michael Chen",
      role: "teacher",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      weeklyScore: 95,
      answersCount: 12,
      isFollowing: false
    },
    {
      id: 102,
      name: "Prof. Lisa Wang",
      role: "teacher",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      weeklyScore: 87,
      answersCount: 9,
      isFollowing: true
    },
    {
      id: 103,
      name: "Cambridge Academy",
      role: "organization",
      avatar: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=150&h=150&fit=crop",
      weeklyScore: 76,
      answersCount: 15,
      isFollowing: false
    },
    {
      id: 104,
      name: "Dr. Sarah Johnson",
      role: "teacher",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      weeklyScore: 68,
      answersCount: 7,
      isFollowing: false
    },
    {
      id: 105,
      name: "TechEd Institute",
      role: "organization",
      avatar: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=150&fit=crop",
      weeklyScore: 62,
      answersCount: 11,
      isFollowing: true
    }
  ];

  // Filter and search logic
  useEffect(() => {
    let filtered = [...questions];

    // Apply search filter
    if (searchQuery?.trim()) {
      filtered = filtered?.filter(question =>
        question?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        question?.content?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        question?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase())) ||
        question?.subject?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply subject filter
    if (filters?.subjects?.length > 0) {
      filtered = filtered?.filter(question =>
        filters?.subjects?.includes(question?.subject)
      );
    }

    // Apply grade level filter
    if (filters?.gradeLevel?.length > 0) {
      filtered = filtered?.filter(question =>
        filters?.gradeLevel?.includes(question?.gradeLevel)
      );
    }

    // Apply status filter
    if (filters?.status?.length > 0) {
      filtered = filtered?.filter(question => {
        if (filters?.status?.includes('unanswered') && question?.answerCount === 0) return true;
        if (filters?.status?.includes('answered') && question?.answerCount > 0 && !question?.topAnswer) return true;
        if (filters?.status?.includes('solved') && question?.topAnswer) return true;
        return false;
      });
    }

    // Apply urgency filter
    if (filters?.urgency?.length > 0) {
      filtered = filtered?.filter(question =>
        filters?.urgency?.includes(question?.urgency)
      );
    }

    // Apply sorting
    switch (filters?.sortBy) {
      case 'recent':
        filtered?.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        break;
      case 'popular':
        filtered?.sort((a, b) => (b?.votes + b?.views) - (a?.votes + a?.views));
        break;
      case 'unanswered':
        filtered?.sort((a, b) => a?.answerCount - b?.answerCount);
        break;
      case 'highScore':
        filtered?.sort((a, b) => (b?.topAnswer?.score || 0) - (a?.topAnswer?.score || 0));
        break;
      default:
        break;
    }

    setFilteredQuestions(filtered);
  }, [questions, searchQuery, filters]);

  const handleVote = (questionId, voteType) => {
    setQuestions(prev => prev?.map(question => {
      if (question?.id === questionId) {
        let newVotes = question?.votes;
        if (question?.userVote === 'up' && voteType !== 'up') newVotes--;
        if (question?.userVote === 'down' && voteType !== 'down') newVotes++;
        if (voteType === 'up' && question?.userVote !== 'up') newVotes++;
        if (voteType === 'down' && question?.userVote !== 'down') newVotes--;
        
        return {
          ...question,
          votes: newVotes,
          userVote: voteType
        };
      }
      return question;
    }));
  };

  const handleBookmark = (questionId, bookmarked) => {
    setQuestions(prev => prev?.map(question => 
      question?.id === questionId 
        ? { ...question, isBookmarked: bookmarked }
        : question
    ));
  };

  const handleQuestionSubmit = (questionData) => {
    const newQuestion = {
      ...questionData,
      id: Date.now(),
      votes: 0,
      answerCount: 0,
      views: 1,
      userVote: null,
      isBookmarked: false
    };
    
    setQuestions(prev => [newQuestion, ...prev]);
    console.log('New question submitted:', newQuestion);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    // Search is handled by useEffect
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Icon name="Loader2" size={32} className="animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">Loading questions...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
                Doubts & Q&A
              </h1>
              <p className="text-muted-foreground">
                Get help from teachers and experts in the community
              </p>
            </div>
            
            {/* Ask Question Button */}
            {(currentUser?.role === 'student' || currentUser?.role === 'parent') && (
              <Button
                onClick={() => setIsQuestionModalOpen(true)}
                iconName="Plus"
                iconPosition="left"
                className="lg:flex-shrink-0"
              >
                Ask Question
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            icon="MessageCircleQuestion"
            title="Total Questions"
            value={1247}
            subtitle="This month"
            color="primary"
          />
          <StatsCard
            icon="MessageCircle"
            title="Answered"
            value={1089}
            subtitle="87% success rate"
            color="success"
          />
          <StatsCard
            icon="Clock"
            title="Avg Response"
            value={24}
            subtitle="minutes"
            color="warning"
          />
          <StatsCard
            icon="Users"
            title="Active Helpers"
            value={156}
            subtitle="Teachers & experts"
            color="secondary"
          />
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <form onSubmit={handleSearchSubmit} className="relative max-w-2xl">
            <Input
              type="search"
              placeholder="Search questions, topics, or subjects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="pr-20"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
              {searchQuery && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={clearSearch}
                  className="h-8 w-8"
                >
                  <Icon name="X" size={16} />
                </Button>
              )}
              <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="h-8 w-8"
              >
                <Icon name="Search" size={16} />
              </Button>
            </div>
          </form>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filter Panel */}
          <div className="lg:col-span-1">
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setIsFilterPanelOpen(true)}
                iconName="Filter"
                iconPosition="left"
                fullWidth
              >
                Filters
                {(filters?.subjects?.length + filters?.gradeLevel?.length + filters?.status?.length + filters?.urgency?.length) > 0 && (
                  <span className="ml-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                    {filters?.subjects?.length + filters?.gradeLevel?.length + filters?.status?.length + filters?.urgency?.length}
                  </span>
                )}
              </Button>
            </div>
            
            <FilterPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              isOpen={isFilterPanelOpen}
              onToggle={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
            />
          </div>

          {/* Questions Feed */}
          <div className="lg:col-span-2">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                  {searchQuery ? `Search Results` : 'All Questions'}
                </h2>
                <span className="text-sm text-muted-foreground">
                  {filteredQuestions?.length} questions
                </span>
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-6">
              {filteredQuestions?.length > 0 ? (
                filteredQuestions?.map((question) => (
                  <QuestionCard
                    key={question?.id}
                    question={question}
                    onVote={handleVote}
                    onBookmark={handleBookmark}
                    currentUser={currentUser}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <Icon name="MessageCircleQuestion" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                    No questions found
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {searchQuery 
                      ? `No questions match your search "${searchQuery}"`
                      : 'No questions match your current filters'
                    }
                  </p>
                  {searchQuery ? (
                    <Button variant="outline" onClick={clearSearch}>
                      Clear Search
                    </Button>
                  ) : (
                    <Button variant="outline" onClick={() => setFilters({
                      subjects: [],
                      gradeLevel: [],
                      status: [],
                      urgency: [],
                      sortBy: 'recent'
                    })}>
                      Clear Filters
                    </Button>
                  )}
                </div>
              )}
            </div>

            {/* Load More Button */}
            {filteredQuestions?.length > 0 && (
              <div className="text-center mt-8">
                <Button
                  variant="outline"
                  onClick={() => console.log('Load more questions')}
                >
                  Load More Questions
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Top Contributors */}
            <TopContributors 
              contributors={topContributors}
              currentUser={currentUser}
            />

            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-heading font-semibold text-foreground mb-4">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  fullWidth
                  iconName="BookOpen"
                  iconPosition="left"
                  onClick={() => console.log('Browse by subject')}
                >
                  Browse by Subject
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Trophy"
                  iconPosition="left"
                  onClick={() => console.log('View leaderboard')}
                >
                  View Leaderboard
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Bookmark"
                  iconPosition="left"
                  onClick={() => console.log('My bookmarks')}
                >
                  My Bookmarks
                </Button>
              </div>
            </div>

            {/* Study Tips */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-heading font-semibold text-foreground mb-4">
                Study Tips
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <Icon name="Lightbulb" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Be specific in your questions to get better answers
                  </p>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="Search" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Search existing questions before asking new ones
                  </p>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="Heart" size={16} className="text-error mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">
                    Thank helpful contributors by voting up their answers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Question Modal */}
      <QuestionModal
        isOpen={isQuestionModalOpen}
        onClose={() => setIsQuestionModalOpen(false)}
        onSubmit={handleQuestionSubmit}
        currentUser={currentUser}
      />
      {/* Floating Action Button (Mobile) */}
      {(currentUser?.role === 'student' || currentUser?.role === 'parent') && (
        <Button
          onClick={() => setIsQuestionModalOpen(true)}
          className="fixed bottom-20 right-4 lg:hidden w-14 h-14 rounded-full shadow-elevation-4"
          size="icon"
        >
          <Icon name="Plus" size={24} />
        </Button>
      )}
    </div>
  );
};

export default DoubtsQA;