import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PostEditor = ({ content, setContent, characterLimit = 2000 }) => {
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef(null);

  const formatText = (format) => {
    const textarea = textareaRef?.current;
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const selectedText = content?.substring(start, end);
    
    let formattedText = '';
    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`;
        break;
      case 'italic':
        formattedText = `*${selectedText}*`;
        break;
      case 'link':
        formattedText = `[${selectedText || 'Link text'}](URL)`;
        break;
      default:
        formattedText = selectedText;
    }
    
    const newContent = content?.substring(0, start) + formattedText + content?.substring(end);
    setContent(newContent);
    
    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + formattedText?.length, start + formattedText?.length);
    }, 0);
  };

  const remainingChars = characterLimit - content?.length;
  const isOverLimit = remainingChars < 0;

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-heading font-medium text-foreground">Write your post</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => formatText('bold')}
            className="p-2"
          >
            <Icon name="Bold" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => formatText('italic')}
            className="p-2"
          >
            <Icon name="Italic" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => formatText('link')}
            className="p-2"
          >
            <Icon name="Link" size={16} />
          </Button>
        </div>
      </div>
      <div className={`relative border rounded-lg transition-colors ${
        isFocused ? 'border-primary' : 'border-border'
      } ${isOverLimit ? 'border-error' : ''}`}>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e?.target?.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Share your knowledge, ask questions, or start a discussion..."
          className="w-full h-32 p-3 bg-transparent resize-none focus:outline-none text-foreground placeholder-muted-foreground"
        />
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="text-sm text-muted-foreground">
          Add formatting with **bold**, *italic*, or [links](URL)
        </div>
        <div className={`text-sm font-medium ${
          isOverLimit ? 'text-error' : remainingChars < 100 ? 'text-warning' : 'text-muted-foreground'
        }`}>
          {remainingChars} characters remaining
        </div>
      </div>
    </div>
  );
};

export default PostEditor;