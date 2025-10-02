import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AudioIntegration = ({ selectedAudio, setSelectedAudio }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);

  const popularTracks = [
    {
      id: 1,
      title: "Peaceful Study",
      artist: "Ambient Sounds",
      duration: 180,
      preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
      category: "Study"
    },
    {
      id: 2,
      title: "Motivational Beat",
      artist: "Upbeat Music",
      duration: 120,
      preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
      category: "Motivation"
    },
    {
      id: 3,
      title: "Nature Sounds",
      artist: "Forest Ambience",
      duration: 240,
      preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
      category: "Nature"
    },
    {
      id: 4,
      title: "Classical Focus",
      artist: "Piano Collection",
      duration: 200,
      preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
      category: "Classical"
    }
  ];

  useEffect(() => {
    const audio = audioRef?.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio?.currentTime);
    const updateDuration = () => setDuration(audio?.duration);
    const handleEnded = () => setIsPlaying(false);

    audio?.addEventListener('timeupdate', updateTime);
    audio?.addEventListener('loadedmetadata', updateDuration);
    audio?.addEventListener('ended', handleEnded);

    return () => {
      audio?.removeEventListener('timeupdate', updateTime);
      audio?.removeEventListener('loadedmetadata', updateDuration);
      audio?.removeEventListener('ended', handleEnded);
    };
  }, [selectedAudio]);

  const togglePlayPause = () => {
    const audio = audioRef?.current;
    if (!audio || !selectedAudio) return;

    if (isPlaying) {
      audio?.pause();
    } else {
      audio?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef?.current;
    if (!audio || !duration) return;

    const rect = e?.currentTarget?.getBoundingClientRect();
    const percent = (e?.clientX - rect?.left) / rect?.width;
    const newTime = percent * duration;
    
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e?.target?.value);
    setVolume(newVolume);
    if (audioRef?.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const selectTrack = (track) => {
    if (selectedAudio?.id === track?.id) {
      setSelectedAudio(null);
      setIsPlaying(false);
    } else {
      setSelectedAudio(track);
      setIsPlaying(false);
      setCurrentTime(0);
    }
  };

  const handleCustomUpload = (e) => {
    const file = e?.target?.files?.[0];
    if (file && file?.type?.startsWith('audio/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const customTrack = {
          id: 'custom-' + Date.now(),
          title: file?.name?.replace(/\.[^/.]+$/, ""),
          artist: "Custom Upload",
          duration: 0,
          preview: e?.target?.result,
          category: "Custom",
          isCustom: true
        };
        setSelectedAudio(customTrack);
        setIsPlaying(false);
        setCurrentTime(0);
      };
      reader?.readAsDataURL(file);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-medium text-foreground">Add Audio Track</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => fileInputRef?.current?.click()}
          iconName="Upload"
          iconPosition="left"
        >
          Upload Custom
        </Button>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleCustomUpload}
        className="hidden"
      />
      {/* Selected Audio Player */}
      {selectedAudio && (
        <div className="bg-muted rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-3 mb-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={togglePlayPause}
              className="flex-shrink-0"
            >
              <Icon name={isPlaying ? "Pause" : "Play"} size={20} />
            </Button>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{selectedAudio?.title}</p>
              <p className="text-sm text-muted-foreground truncate">{selectedAudio?.artist}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedAudio(null)}
            >
              <Icon name="X" size={16} />
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="mb-3">
            <div
              className="w-full h-2 bg-border rounded-full cursor-pointer"
              onClick={handleSeek}
            >
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Volume Control */}
          <div className="flex items-center space-x-2">
            <Icon name="Volume2" size={16} className="text-muted-foreground" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={handleVolumeChange}
              className="flex-1 h-1 bg-border rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-xs text-muted-foreground w-8">
              {Math.round(volume * 100)}%
            </span>
          </div>

          <audio
            ref={audioRef}
            src={selectedAudio?.preview}
            preload="metadata"
          />
        </div>
      )}
      {/* Popular Tracks */}
      <div>
        <h4 className="font-medium text-foreground mb-3">Popular Tracks</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {popularTracks?.map((track) => (
            <div
              key={track?.id}
              onClick={() => selectTrack(track)}
              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedAudio?.id === track?.id
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  selectedAudio?.id === track?.id ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}>
                  <Icon name="Music" size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{track?.title}</p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>{track?.artist}</span>
                    <span>•</span>
                    <span>{formatTime(track?.duration)}</span>
                    <span>•</span>
                    <span className="px-1 py-0.5 bg-accent/20 text-accent rounded">
                      {track?.category}
                    </span>
                  </div>
                </div>
                {selectedAudio?.id === track?.id && (
                  <Icon name="Check" size={16} className="text-primary" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-3">
        Audio tracks will play in the background when users view your post. Keep volume moderate for better user experience.
      </p>
    </div>
  );
};

export default AudioIntegration;