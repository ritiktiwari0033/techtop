import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DraftManager = ({ 
  content, 
  images, 
  video, 
  selectedAudio, 
  selectedCategories, 
  selectedSubjects, 
  privacy,
  onLoadDraft 
}) => {
  const [drafts, setDrafts] = useState([]);
  const [showDrafts, setShowDrafts] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);

  // Load drafts from localStorage on component mount
  useEffect(() => {
    const savedDrafts = localStorage.getItem('techtop_post_drafts');
    if (savedDrafts) {
      try {
        setDrafts(JSON.parse(savedDrafts));
      } catch (error) {
        console.error('Error loading drafts:', error);
      }
    }
  }, []);

  // Auto-save functionality
  useEffect(() => {
    if (!autoSaveEnabled) return;

    const autoSaveTimer = setTimeout(() => {
      if (content?.trim() || images?.length > 0 || video || selectedAudio) {
        saveDraft(true);
      }
    }, 30000); // Auto-save every 30 seconds

    return () => clearTimeout(autoSaveTimer);
  }, [content, images, video, selectedAudio, selectedCategories, selectedSubjects, privacy, autoSaveEnabled]);

  const saveDraft = (isAutoSave = false) => {
    if (!content?.trim() && images?.length === 0 && !video && !selectedAudio) {
      return;
    }

    const draft = {
      id: isAutoSave && lastSaved ? lastSaved?.id : Date.now(),
      title: content?.slice(0, 50) + (content?.length > 50 ? '...' : '') || 'Untitled Draft',
      content,
      images: images?.map(img => ({ ...img, preview: null })), // Remove preview for storage
      video: video ? { ...video, preview: null } : null,
      selectedAudio,
      selectedCategories,
      selectedSubjects,
      privacy,
      savedAt: new Date()?.toISOString(),
      isAutoSave
    };

    setDrafts(prev => {
      const filtered = prev?.filter(d => d?.id !== draft?.id);
      const updated = [draft, ...filtered]?.slice(0, 10); // Keep only 10 drafts
      localStorage.setItem('techtop_post_drafts', JSON.stringify(updated));
      return updated;
    });

    setLastSaved(draft);
  };

  const loadDraft = (draft) => {
    onLoadDraft(draft);
    setShowDrafts(false);
  };

  const deleteDraft = (draftId) => {
    setDrafts(prev => {
      const updated = prev?.filter(d => d?.id !== draftId);
      localStorage.setItem('techtop_post_drafts', JSON.stringify(updated));
      return updated;
    });
  };

  const clearAllDrafts = () => {
    setDrafts([]);
    localStorage.removeItem('techtop_post_drafts');
    setLastSaved(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-medium text-foreground">Draft Manager</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => saveDraft(false)}
            iconName="Save"
            iconPosition="left"
            disabled={!content?.trim() && images?.length === 0 && !video && !selectedAudio}
          >
            Save Draft
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDrafts(!showDrafts)}
            iconName={showDrafts ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            Drafts ({drafts?.length})
          </Button>
        </div>
      </div>
      {/* Auto-save Settings */}
      <div className="flex items-center justify-between mb-4 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={16} className="text-muted-foreground" />
          <div>
            <p className="text-sm font-medium text-foreground">Auto-save</p>
            <p className="text-xs text-muted-foreground">
              {lastSaved ? `Last saved: ${formatDate(lastSaved?.savedAt)}` : 'Not saved yet'}
            </p>
          </div>
        </div>
        <div className="relative">
          <input
            type="checkbox"
            checked={autoSaveEnabled}
            onChange={(e) => setAutoSaveEnabled(e?.target?.checked)}
            className="sr-only"
          />
          <div className={`w-10 h-5 rounded-full transition-colors cursor-pointer ${
            autoSaveEnabled ? 'bg-primary' : 'bg-border'
          }`} onClick={() => setAutoSaveEnabled(!autoSaveEnabled)}>
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
              autoSaveEnabled ? 'translate-x-5' : 'translate-x-0.5'
            } mt-0.5`} />
          </div>
        </div>
      </div>
      {/* Drafts List */}
      {showDrafts && (
        <div className="space-y-2">
          {drafts?.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="FileText" size={32} className="mx-auto mb-2 text-muted-foreground" />
              <p className="text-muted-foreground">No drafts saved yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Start writing to automatically save drafts
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-foreground">Saved Drafts</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllDrafts}
                  className="text-destructive hover:text-destructive"
                >
                  Clear All
                </Button>
              </div>
              
              <div className="max-h-64 overflow-y-auto space-y-2">
                {drafts?.map((draft) => (
                  <div
                    key={draft?.id}
                    className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <Icon name="FileText" size={16} className="text-muted-foreground" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{draft?.title}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <span>{formatDate(draft?.savedAt)}</span>
                        {draft?.isAutoSave && (
                          <>
                            <span>•</span>
                            <span className="text-accent">Auto-saved</span>
                          </>
                        )}
                        {(draft?.images?.length > 0 || draft?.video || draft?.selectedAudio) && (
                          <>
                            <span>•</span>
                            <div className="flex items-center space-x-1">
                              {draft?.images?.length > 0 && <Icon name="Image" size={10} />}
                              {draft?.video && <Icon name="Video" size={10} />}
                              {draft?.selectedAudio && <Icon name="Music" size={10} />}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => loadDraft(draft)}
                        className="p-2"
                      >
                        <Icon name="Upload" size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteDraft(draft?.id)}
                        className="p-2 text-destructive hover:text-destructive"
                      >
                        <Icon name="Trash2" size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default DraftManager;