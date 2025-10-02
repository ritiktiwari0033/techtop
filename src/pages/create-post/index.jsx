import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PostEditor from './components/PostEditor';
import MediaUpload from './components/MediaUpload';
import AudioIntegration from './components/AudioIntegration';
import CategoryTags from './components/CategoryTags';
import PrivacySettings from './components/PrivacySettings';
import DraftManager from './components/DraftManager';

const CreatePost = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState(null);
  const [selectedAudio, setSelectedAudio] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [privacy, setPrivacy] = useState('public');
  const [allowComments, setAllowComments] = useState(true);
  const [allowSharing, setAllowSharing] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Form validation
  const isFormValid = () => {
    return content?.trim()?.length > 0 && selectedCategories?.length > 0;
  };

  // Handle draft loading
  const handleLoadDraft = (draft) => {
    setContent(draft?.content || '');
    setImages(draft?.images || []);
    setVideo(draft?.video || null);
    setSelectedAudio(draft?.selectedAudio || null);
    setSelectedCategories(draft?.selectedCategories || []);
    setSelectedSubjects(draft?.selectedSubjects || []);
    setPrivacy(draft?.privacy || 'public');
  };

  // Handle form submission
  const handlePublish = async () => {
    if (!isFormValid()) {
      alert('Please fill in the required fields: content and at least one category.');
      return;
    }

    setIsPublishing(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock post data
      const postData = {
        id: Date.now(),
        content,
        images,
        video,
        audio: selectedAudio,
        categories: selectedCategories,
        subjects: selectedSubjects,
        privacy,
        allowComments,
        allowSharing,
        author: {
          id: 1,
          name: 'John Doe',
          avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
          role: 'Teacher'
        },
        createdAt: new Date()?.toISOString(),
        likes: 0,
        comments: 0,
        shares: 0
      };

      console.log('Post published:', postData);

      // Clear form
      setContent('');
      setImages([]);
      setVideo(null);
      setSelectedAudio(null);
      setSelectedCategories([]);
      setSelectedSubjects([]);
      setPrivacy('public');
      setAllowComments(true);
      setAllowSharing(true);

      // Navigate to dashboard
      navigate('/dashboard', { 
        state: { 
          message: 'Post published successfully!',
          newPost: postData
        }
      });

    } catch (error) {
      console.error('Error publishing post:', error);
      alert('Failed to publish post. Please try again.');
    } finally {
      setIsPublishing(false);
    }
  };

  // Handle preview toggle
  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  // Preview component
  const PostPreview = () => (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
          <Icon name="User" size={20} color="white" />
        </div>
        <div>
          <p className="font-medium text-foreground">John Doe</p>
          <p className="text-sm text-muted-foreground">Teacher • Just now</p>
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <p className="text-foreground whitespace-pre-wrap">{content}</p>
      </div>

      {/* Categories */}
      {selectedCategories?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {selectedCategories?.map((category) => (
            <span
              key={category}
              className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md capitalize"
            >
              {category}
            </span>
          ))}
        </div>
      )}

      {/* Subjects */}
      {selectedSubjects?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {selectedSubjects?.map((subject) => (
            <span
              key={subject}
              className="px-2 py-1 bg-accent/10 text-accent text-sm rounded-md"
            >
              #{subject}
            </span>
          ))}
        </div>
      )}

      {/* Media Preview */}
      {images?.length > 0 && (
        <div className="grid grid-cols-2 gap-2 mb-4">
          {images?.slice(0, 4)?.map((image, index) => (
            <div key={image?.id} className="aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src={image?.preview}
                alt="Post media"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {video && (
        <div className="mb-4">
          <video
            src={video?.preview}
            className="w-full max-h-64 rounded-lg"
            controls
          />
        </div>
      )}

      {selectedAudio && (
        <div className="mb-4 p-3 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Music" size={16} />
            <span className="text-sm font-medium">{selectedAudio?.title}</span>
            <span className="text-xs text-muted-foreground">by {selectedAudio?.artist}</span>
          </div>
        </div>
      )}

      {/* Engagement */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-6">
          <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary">
            <Icon name="Heart" size={16} />
            <span className="text-sm">0</span>
          </button>
          <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary">
            <Icon name="MessageCircle" size={16} />
            <span className="text-sm">0</span>
          </button>
          <button className="flex items-center space-x-1 text-muted-foreground hover:text-primary">
            <Icon name="Share2" size={16} />
            <span className="text-sm">0</span>
          </button>
        </div>
        <div className="flex items-center space-x-1 text-muted-foreground">
          <Icon name={privacy === 'public' ? 'Globe' : privacy === 'followers' ? 'Users' : 'Lock'} size={14} />
          <span className="text-xs capitalize">{privacy}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Create Post</h1>
            <p className="text-muted-foreground">Share your knowledge with the TechTop community</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={togglePreview}
              iconName="Eye"
              iconPosition="left"
            >
              {showPreview ? 'Hide Preview' : 'Preview'}
            </Button>
            <Button
              variant="default"
              onClick={handlePublish}
              loading={isPublishing}
              disabled={!isFormValid() || isPublishing}
              iconName="Send"
              iconPosition="left"
            >
              {isPublishing ? 'Publishing...' : 'Publish Post'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Post Editor */}
            <PostEditor
              content={content}
              setContent={setContent}
            />

            {/* Media Upload */}
            <MediaUpload
              images={images}
              setImages={setImages}
              video={video}
              setVideo={setVideo}
            />

            {/* Audio Integration */}
            <AudioIntegration
              selectedAudio={selectedAudio}
              setSelectedAudio={setSelectedAudio}
            />

            {/* Category Tags */}
            <CategoryTags
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              selectedSubjects={selectedSubjects}
              setSelectedSubjects={setSelectedSubjects}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Privacy Settings */}
            <PrivacySettings
              privacy={privacy}
              setPrivacy={setPrivacy}
              allowComments={allowComments}
              setAllowComments={setAllowComments}
              allowSharing={allowSharing}
              setAllowSharing={setAllowSharing}
            />

            {/* Draft Manager */}
            <DraftManager
              content={content}
              images={images}
              video={video}
              selectedAudio={selectedAudio}
              selectedCategories={selectedCategories}
              selectedSubjects={selectedSubjects}
              privacy={privacy}
              onLoadDraft={handleLoadDraft}
            />

            {/* Publishing Guidelines */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-heading font-medium text-foreground mb-3">Publishing Guidelines</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5" />
                  <span>Be respectful and constructive in your posts</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5" />
                  <span>Use relevant categories and subject tags</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5" />
                  <span>Ensure media files meet size requirements</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="Check" size={14} className="text-success mt-0.5" />
                  <span>Verify content accuracy before publishing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between">
                <h2 className="font-heading font-semibold text-foreground">Post Preview</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={togglePreview}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
              <div className="p-4">
                <PostPreview />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatePost;