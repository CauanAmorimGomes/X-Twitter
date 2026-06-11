import { useState, useRef } from 'react';
import { Image, X, Globe } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';

interface ComposeBoxProps {
  placeholder?: string;
  onPost?: () => void;
  compact?: boolean;
}

export default function ComposeBox({ placeholder = 'O que está acontecendo?', onPost, compact = false }: ComposeBoxProps) {
  const [content, setContent] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { currentUser, createPost } = useStore();

  if (!currentUser) return null;

  const handleSubmit = () => {
    if (!content.trim() && !imagePreview) return;
    createPost(content, imagePreview || undefined);
    setContent('');
    setImagePreview(null);
    onPost?.();
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    // Auto-resize
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const charCount = content.length;
  const maxChars = 280;
  const isOverLimit = charCount > maxChars;
  const charPercent = Math.min((charCount / maxChars) * 100, 100);

  return (
    <div className={`px-4 ${compact ? 'py-2' : 'py-3'} border-b border-x-light-border dark:border-x-dark-border`}>
      <div className="flex gap-3">
        <img
          src={getAvatarUrl(currentUser)}
          alt={currentUser.displayName}
          className={`rounded-full object-cover shrink-0 ${compact ? 'w-8 h-8' : 'w-10 h-10'}`}
        />
        <div className="flex-1 min-w-0">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleTextChange}
            onFocus={() => setIsFocused(true)}
            placeholder={placeholder}
            className={`w-full bg-transparent resize-none outline-none placeholder:text-x-light-secondary dark:placeholder:text-x-dark-secondary ${compact ? 'text-base min-h-[40px]' : 'text-xl min-h-[56px]'}`}
            rows={1}
          />

          {/* Image Preview */}
          {imagePreview && (
            <div className="relative mt-2 rounded-2xl overflow-hidden">
              <img src={imagePreview} alt="Preview" className="max-h-80 rounded-2xl w-full object-cover" />
              <button
                onClick={() => setImagePreview(null)}
                className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 hover:bg-black/90"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {(isFocused || content) && (
            <div className="flex items-center gap-1 mt-2 text-x-blue text-sm py-1 border-b border-x-light-border dark:border-x-dark-border">
              <Globe size={14} />
              <span>Todos podem responder</span>
            </div>
          )}

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 rounded-full hover:bg-x-blue/10 text-x-blue transition-colors"
              >
                <Image size={20} />
              </button>
            </div>

            <div className="flex items-center gap-3">
              {charCount > 0 && (
                <div className="relative w-6 h-6">
                  <svg className="w-6 h-6 -rotate-90" viewBox="0 0 24 24">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-x-light-border dark:text-x-dark-border"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray={`${charPercent * 0.628} 100`}
                      className={isOverLimit ? 'text-red-500' : charCount > 260 ? 'text-yellow-500' : 'text-x-blue'}
                    />
                  </svg>
                </div>
              )}
              <button
                onClick={handleSubmit}
                disabled={(!content.trim() && !imagePreview) || isOverLimit}
                className="bg-x-blue hover:bg-x-blue-hover text-white font-bold rounded-full px-5 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Postar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
