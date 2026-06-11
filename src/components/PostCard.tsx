import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Repeat2, Share, Trash2, MoreHorizontal } from 'lucide-react';
import { Post } from '../types';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';
import { formatTimeAgo } from '../utils/formatTime';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const navigate = useNavigate();
  const { currentUser, likePost, retweetPost, getUserById, deletePost } = useStore();
  const [showMenu, setShowMenu] = useState(false);
  const [isLikeAnimating, setIsLikeAnimating] = useState(false);

  const author = getUserById(post.authorId);
  if (!author) return null;

  const isLiked = currentUser ? post.likes.includes(currentUser.id) : false;
  const isRetweeted = currentUser ? post.retweets.includes(currentUser.id) : false;
  const isOwner = currentUser?.id === post.authorId;

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    likePost(post.id);
    if (!isLiked) {
      setIsLikeAnimating(true);
      setTimeout(() => setIsLikeAnimating(false), 400);
    }
  };

  const handleRetweet = (e: React.MouseEvent) => {
    e.stopPropagation();
    retweetPost(post.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deletePost(post.id);
    setShowMenu(false);
  };

  const handleNavigateProfile = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/profile/${author.username}`);
  };

  const handleNavigatePost = () => {
    navigate(`/post/${post.id}`);
  };

  const renderContent = (content: string) => {
    const parts = content.split(/(#\w+|@\w+|https?:\/\/\S+)/g);
    return parts.map((part, i) => {
      if (part.startsWith('#')) {
        return (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/hashtags/${part.slice(1).toLowerCase()}`);
            }}
            className="text-x-blue hover:underline"
          >
            {part}
          </button>
        );
      }
      if (part.startsWith('@')) {
        return (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/profile/${part.slice(1)}`);
            }}
            className="text-x-blue hover:underline"
          >
            {part}
          </button>
        );
      }
      if (part.startsWith('http')) {
        return (
          <span key={i} className="text-x-blue hover:underline cursor-pointer">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <article
      onClick={handleNavigatePost}
      className="px-4 py-3 border-b border-x-light-border dark:border-x-dark-border hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors cursor-pointer animate-fade-in"
    >
      {post.retweetedBy && (
        <div className="flex items-center gap-2 text-x-light-secondary dark:text-x-dark-secondary text-sm ml-8 mb-1">
          <Repeat2 size={14} />
          <span className="font-bold">Retweetado</span>
        </div>
      )}

      <div className="flex gap-3">
        {/* Avatar */}
        <button onClick={handleNavigateProfile} className="shrink-0">
          <img
            src={getAvatarUrl(author)}
            alt={author.displayName}
            className="w-10 h-10 rounded-full object-cover hover:opacity-90 transition-opacity"
          />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 min-w-0">
              <button
                onClick={handleNavigateProfile}
                className="font-bold text-[15px] hover:underline truncate"
              >
                {author.displayName}
              </button>
              {author.verified && (
                <span className="text-x-blue shrink-0">✓</span>
              )}
              <span className="text-x-light-secondary dark:text-x-dark-secondary text-[15px] truncate">
                @{author.username}
              </span>
              <span className="text-x-light-secondary dark:text-x-dark-secondary text-[15px] shrink-0">
                · {formatTimeAgo(post.createdAt)}
              </span>
            </div>

            {/* Menu */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
                className="p-1.5 -m-1.5 rounded-full hover:bg-x-blue/10 hover:text-x-blue transition-colors"
              >
                <MoreHorizontal size={18} />
              </button>
              {showMenu && (
                <div className="absolute right-0 top-8 bg-white dark:bg-x-dark-surface rounded-xl shadow-xl border border-x-light-border dark:border-x-dark-border overflow-hidden z-20 min-w-[200px]">
                  {isOwner && (
                    <button
                      onClick={handleDelete}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-x-light-border dark:hover:bg-x-dark-border w-full text-left text-red-500"
                    >
                      <Trash2 size={18} />
                      <span className="font-bold">Excluir</span>
                    </button>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); setShowMenu(false); }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-x-light-border dark:hover:bg-x-dark-border w-full text-left"
                  >
                    <Share size={18} />
                    <span>Compartilhar</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Text */}
          <p className="text-[15px] leading-relaxed mt-0.5 whitespace-pre-wrap break-words">
            {renderContent(post.content)}
          </p>

          {/* Image */}
          {post.image && (
            <div className="mt-3 rounded-2xl overflow-hidden border border-x-light-border dark:border-x-dark-border">
              <img
                src={post.image}
                alt="Post image"
                className="w-full max-h-[512px] object-cover"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between mt-3 max-w-[425px] -ml-2">
            {/* Comment */}
            <button
              onClick={(e) => { e.stopPropagation(); navigate(`/post/${post.id}`); }}
              className="flex items-center gap-1 group"
            >
              <div className="p-2 rounded-full group-hover:bg-x-blue/10 transition-colors">
                <MessageCircle size={18} className="text-x-light-secondary dark:text-x-dark-secondary group-hover:text-x-blue transition-colors" />
              </div>
              <span className="text-sm text-x-light-secondary dark:text-x-dark-secondary group-hover:text-x-blue transition-colors">
                {post.comments.length || ''}
              </span>
            </button>

            {/* Retweet */}
            <button onClick={handleRetweet} className="flex items-center gap-1 group">
              <div className="p-2 rounded-full group-hover:bg-x-green/10 transition-colors">
                <Repeat2
                  size={18}
                  className={`transition-colors ${isRetweeted ? 'text-x-green' : 'text-x-light-secondary dark:text-x-dark-secondary group-hover:text-x-green'}`}
                />
              </div>
              <span className={`text-sm transition-colors ${isRetweeted ? 'text-x-green' : 'text-x-light-secondary dark:text-x-dark-secondary group-hover:text-x-green'}`}>
                {post.retweets.length || ''}
              </span>
            </button>

            {/* Like */}
            <button onClick={handleLike} className="flex items-center gap-1 group">
              <div className={`p-2 rounded-full group-hover:bg-x-pink/10 transition-colors ${isLikeAnimating ? 'animate-heart' : ''}`}>
                <Heart
                  size={18}
                  className={`transition-colors ${isLiked ? 'text-x-pink fill-x-pink' : 'text-x-light-secondary dark:text-x-dark-secondary group-hover:text-x-pink'}`}
                />
              </div>
              <span className={`text-sm transition-colors ${isLiked ? 'text-x-pink' : 'text-x-light-secondary dark:text-x-dark-secondary group-hover:text-x-pink'}`}>
                {post.likes.length || ''}
              </span>
            </button>

            {/* Share */}
            <button
              onClick={(e) => e.stopPropagation()}
              className="flex items-center group"
            >
              <div className="p-2 rounded-full group-hover:bg-x-blue/10 transition-colors">
                <Share size={18} className="text-x-light-secondary dark:text-x-dark-secondary group-hover:text-x-blue transition-colors" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
