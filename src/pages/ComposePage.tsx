import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';

export default function ComposePage() {
  const navigate = useNavigate();
  const { currentUser, createPost } = useStore();
  const [content, setContent] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const handlePost = () => {
    if (!content.trim() && !imagePreview) return;
    createPost(content, imagePreview || undefined);
    navigate('/home');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const charCount = content.length;
  const maxChars = 280;
  const isOverLimit = charCount > maxChars;

  return (
    <div className="min-h-screen bg-white dark:bg-black text-x-light-text dark:text-x-dark-text">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-x-light-border dark:border-x-dark-border">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -m-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          onClick={handlePost}
          disabled={(!content.trim() && !imagePreview) || isOverLimit}
          className="bg-x-blue hover:bg-x-blue-hover text-white font-bold rounded-full px-5 py-2 text-sm disabled:opacity-50 transition-colors"
        >
          Postar
        </button>
      </div>

      {/* Compose */}
      <div className="flex gap-3 px-4 py-3">
        <img
          src={getAvatarUrl(currentUser)}
          alt=""
          className="w-10 h-10 rounded-full object-cover shrink-0"
        />
        <div className="flex-1">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleTextChange}
            placeholder="O que está acontecendo?"
            className="w-full bg-transparent resize-none outline-none text-xl min-h-[120px] placeholder:text-x-light-secondary dark:placeholder:text-x-dark-secondary"
            autoFocus
          />

          {imagePreview && (
            <div className="relative mt-2 rounded-2xl overflow-hidden">
              <img src={imagePreview} alt="Preview" className="max-h-80 rounded-2xl w-full object-cover" />
              <button
                onClick={() => setImagePreview(null)}
                className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-black border-t border-x-light-border dark:border-x-dark-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
          <button onClick={() => fileInputRef.current?.click()} className="p-2 rounded-full hover:bg-x-blue/10 text-x-blue">
            <Image size={22} />
          </button>
        </div>
        {charCount > 0 && (
          <span className={`text-sm ${isOverLimit ? 'text-red-500' : charCount > 260 ? 'text-yellow-500' : 'text-x-light-secondary dark:text-x-dark-secondary'}`}>
            {maxChars - charCount}
          </span>
        )}
      </div>
    </div>
  );
}
