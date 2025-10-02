import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MediaUpload = ({ images, setImages, video, setVideo }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    processFiles(files);
  };

  const processFiles = (files) => {
    files?.forEach(file => {
      if (file?.type?.startsWith('image/')) {
        if (images?.length < 4) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const newImage = {
              id: Date.now() + Math.random(),
              file,
              preview: e?.target?.result,
              size: (file?.size / 1024 / 1024)?.toFixed(2)
            };
            setImages(prev => [...prev, newImage]);
          };
          reader?.readAsDataURL(file);
        }
      } else if (file?.type?.startsWith('video/')) {
        if (!video && file?.size <= 50 * 1024 * 1024) { // 50MB limit
          setIsProcessing(true);
          const reader = new FileReader();
          reader.onload = (e) => {
            const videoElement = document.createElement('video');
            videoElement.src = e?.target?.result;
            videoElement.onloadedmetadata = () => {
              if (videoElement?.duration <= 30) {
                setVideo({
                  id: Date.now(),
                  file,
                  preview: e?.target?.result,
                  duration: videoElement?.duration?.toFixed(1),
                  size: (file?.size / 1024 / 1024)?.toFixed(2)
                });
              } else {
                alert('Video must be 30 seconds or less');
              }
              setIsProcessing(false);
            };
          };
          reader?.readAsDataURL(file);
        }
      }
    });
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e?.target?.files);
    processFiles(files);
  };

  const handleVideoSelect = (e) => {
    const files = Array.from(e?.target?.files);
    processFiles(files);
  };

  const removeImage = (imageId) => {
    setImages(prev => prev?.filter(img => img?.id !== imageId));
  };

  const removeVideo = () => {
    setVideo(null);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="font-heading font-medium text-foreground mb-4">Add Media</h3>
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          dragActive 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Icon name="Upload" size={32} className="mx-auto mb-3 text-muted-foreground" />
        <p className="text-foreground font-medium mb-1">
          Drag and drop your files here
        </p>
        <p className="text-sm text-muted-foreground mb-4">
          or click to browse
        </p>
        
        <div className="flex items-center justify-center space-x-3">
          <Button
            variant="outline"
            onClick={() => imageInputRef?.current?.click()}
            iconName="Image"
            iconPosition="left"
          >
            Add Images
          </Button>
          <Button
            variant="outline"
            onClick={() => videoInputRef?.current?.click()}
            iconName="Video"
            iconPosition="left"
            disabled={!!video}
          >
            Add Video
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground mt-3">
          Images: JPG, PNG up to 10MB each (max 4) • Video: MP4, MOV up to 50MB (max 30s)
        </p>
      </div>
      {/* Hidden File Inputs */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleImageSelect}
        className="hidden"
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        onChange={handleVideoSelect}
        className="hidden"
      />
      {/* Image Previews */}
      {images?.length > 0 && (
        <div className="mt-4">
          <h4 className="font-medium text-foreground mb-2">Images ({images?.length}/4)</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {images?.map((image) => (
              <div key={image?.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={image?.preview}
                    alt="Upload preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute -top-2 -right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeImage(image?.id)}
                >
                  <Icon name="X" size={12} />
                </Button>
                <div className="absolute bottom-1 left-1 bg-black/70 text-white text-xs px-1 rounded">
                  {image?.size}MB
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Video Preview */}
      {video && (
        <div className="mt-4">
          <h4 className="font-medium text-foreground mb-2">Video</h4>
          <div className="relative group max-w-sm">
            <div className="aspect-video rounded-lg overflow-hidden bg-muted">
              <video
                src={video?.preview}
                className="w-full h-full object-cover"
                controls
              />
            </div>
            <Button
              variant="destructive"
              size="icon"
              className="absolute -top-2 -right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={removeVideo}
            >
              <Icon name="X" size={12} />
            </Button>
            <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {video?.duration}s • {video?.size}MB
            </div>
          </div>
        </div>
      )}
      {/* Processing Indicator */}
      {isProcessing && (
        <div className="mt-4 flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Loader2" size={16} className="animate-spin" />
          <span>Processing video...</span>
        </div>
      )}
    </div>
  );
};

export default MediaUpload;