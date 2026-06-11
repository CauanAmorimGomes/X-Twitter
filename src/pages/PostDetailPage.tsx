import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, MessageCircle, Repeat2, Share } from 'lucide-react';
import Layout from '../components/Layout';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';
import { formatFullDate, formatTimeAgo } from '../utils/formatTime';

export default function PostDetailPage() {
  const { postId } = useParams<{ postId: string }>();
  const navigate = useNavigate();
  const { posts, currentUser, likePost, retweetPost, addComment, likeComment, getUserById } = useStore();
  const [commentText, setCommentText] = useState('');

  const post = posts.find(p => p.id === postId);
  if (!post) {
    return (
      <Layout>
        <div className="p-8 text-center">
          <h2 className="text-xl font-bold">Post não encontrado</h2>
        </div>
      </Layout>
    );
  }

  const author = getUserById(post.authorId);
  if (!author) return null;

  const isLiked = currentUser ? post.likes.includes(currentUser.id) : false;
  const isRetweeted = currentUser ? post.retweets.includes(currentUser.id) : false;

  const handleComment = () => {
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  const renderContent = (content: string) => {
    const parts = content.split(/(#\w+|@\w+)/g);
    return parts.map((part, i) => {
      if (part.startsWith('#')) {
        return (
          <button key={i} onClick={() => navigate(`/hashtags/${part.slice(1).toLowerCase()}`)} className="text-x-blue hover:underline">
            {part}
          </button>
        );
      }
      if (part.startsWith('@')) {
        return (
          <button key={i} onClick={() => navigate(`/profile/${part.slice(1)}`)} className="text-x-blue hover:underline">
            {part}
          </button>
        );
      }
      return part;
    });
  };

  return (
    <Layout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-6 px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -m-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold">Post</h1>
        </div>
      </div>

      {/* Post */}
      <div className="px-4 py-3">
        {/* Author */}
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(`/profile/${author.username}`)}>
            <img src={getAvatarUrl(author)} alt={author.displayName} className="w-12 h-12 rounded-full object-cover" />
          </button>
          <div>
            <button onClick={() => navigate(`/profile/${author.username}`)} className="font-bold hover:underline flex items-center gap-1">
              {author.displayName}
              {author.verified && <span className="text-x-blue">✓</span>}
            </button>
            <p className="text-x-light-secondary dark:text-x-dark-secondary text-sm">@{author.username}</p>
          </div>
        </div>

        {/* Content */}
        <p className="text-xl leading-relaxed mt-4 whitespace-pre-wrap break-words">
          {renderContent(post.content)}
        </p>

        {/* Image */}
        {post.image && (
          <div className="mt-3 rounded-2xl overflow-hidden border border-x-light-border dark:border-x-dark-border">
            <img src={post.image} alt="Post" className="w-full max-h-[512px] object-cover" />
          </div>
        )}

        {/* Date */}
        <p className="text-x-light-secondary dark:text-x-dark-secondary text-sm mt-4 py-3 border-b border-x-light-border dark:border-x-dark-border">
          {formatFullDate(post.createdAt)}
        </p>

        {/* Stats */}
        <div className="flex gap-6 py-3 border-b border-x-light-border dark:border-x-dark-border text-sm">
          <span>
            <span className="font-bold">{post.retweets.length}</span>{' '}
            <span className="text-x-light-secondary dark:text-x-dark-secondary">Retweets</span>
          </span>
          <span>
            <span className="font-bold">{post.likes.length}</span>{' '}
            <span className="text-x-light-secondary dark:text-x-dark-secondary">Curtidas</span>
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-around py-2 border-b border-x-light-border dark:border-x-dark-border">
          <button className="p-2 rounded-full hover:bg-x-blue/10 hover:text-x-blue transition-colors text-x-light-secondary dark:text-x-dark-secondary">
            <MessageCircle size={22} />
          </button>
          <button
            onClick={() => retweetPost(post.id)}
            className={`p-2 rounded-full hover:bg-x-green/10 transition-colors ${isRetweeted ? 'text-x-green' : 'text-x-light-secondary dark:text-x-dark-secondary hover:text-x-green'}`}
          >
            <Repeat2 size={22} />
          </button>
          <button
            onClick={() => likePost(post.id)}
            className={`p-2 rounded-full hover:bg-x-pink/10 transition-colors ${isLiked ? 'text-x-pink' : 'text-x-light-secondary dark:text-x-dark-secondary hover:text-x-pink'}`}
          >
            <Heart size={22} className={isLiked ? 'fill-current' : ''} />
          </button>
          <button className="p-2 rounded-full hover:bg-x-blue/10 hover:text-x-blue transition-colors text-x-light-secondary dark:text-x-dark-secondary">
            <Share size={22} />
          </button>
        </div>

        {/* Comment Input */}
        {currentUser && (
          <div className="flex gap-3 py-3 border-b border-x-light-border dark:border-x-dark-border">
            <img src={getAvatarUrl(currentUser)} alt="" className="w-10 h-10 rounded-full object-cover shrink-0" />
            <div className="flex-1 flex items-center gap-2">
              <input
                type="text"
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleComment()}
                placeholder="Poste sua resposta"
                className="flex-1 bg-transparent outline-none placeholder:text-x-light-secondary dark:placeholder:text-x-dark-secondary"
              />
              <button
                onClick={handleComment}
                disabled={!commentText.trim()}
                className="bg-x-blue hover:bg-x-blue-hover text-white font-bold rounded-full px-4 py-1.5 text-sm disabled:opacity-50 transition-colors"
              >
                Responder
              </button>
            </div>
          </div>
        )}

        {/* Comments */}
        {post.comments.map(comment => {
          const commentAuthor = getUserById(comment.authorId);
          if (!commentAuthor) return null;
          const commentLiked = currentUser ? comment.likes.includes(currentUser.id) : false;

          return (
            <div key={comment.id} className="flex gap-3 py-3 border-b border-x-light-border dark:border-x-dark-border animate-fade-in">
              <button onClick={() => navigate(`/profile/${commentAuthor.username}`)}>
                <img src={getAvatarUrl(commentAuthor)} alt="" className="w-10 h-10 rounded-full object-cover" />
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <button onClick={() => navigate(`/profile/${commentAuthor.username}`)} className="font-bold text-sm hover:underline">
                    {commentAuthor.displayName}
                  </button>
                  {commentAuthor.verified && <span className="text-x-blue text-sm">✓</span>}
                  <span className="text-x-light-secondary dark:text-x-dark-secondary text-sm">
                    @{commentAuthor.username} · {formatTimeAgo(comment.createdAt)}
                  </span>
                </div>
                <p className="text-[15px] mt-0.5">{comment.content}</p>
                <button
                  onClick={() => likeComment(post.id, comment.id)}
                  className="flex items-center gap-1 mt-2 group"
                >
                  <Heart
                    size={14}
                    className={`transition-colors ${commentLiked ? 'text-x-pink fill-current' : 'text-x-light-secondary dark:text-x-dark-secondary group-hover:text-x-pink'}`}
                  />
                  {comment.likes.length > 0 && (
                    <span className={`text-xs ${commentLiked ? 'text-x-pink' : 'text-x-light-secondary dark:text-x-dark-secondary'}`}>
                      {comment.likes.length}
                    </span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="h-20" />
    </Layout>
  );
}
