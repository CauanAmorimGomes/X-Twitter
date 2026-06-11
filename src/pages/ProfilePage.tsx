import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, LinkIcon } from 'lucide-react';
import Layout from '../components/Layout';
import PostCard from '../components/PostCard';
import { useStore } from '../store/useStore';
import { getAvatarUrl, getBannerGradient } from '../data/mockData';
import { formatJoinDate } from '../utils/formatTime';

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { users, posts, currentUser, followUser, unfollowUser, updateProfile } = useStore();
  const [activeTab, setActiveTab] = useState<'posts' | 'replies' | 'likes'>('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [editBio, setEditBio] = useState('');
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editWebsite, setEditWebsite] = useState('');

  const user = users.find(u => u.username === username);
  if (!user) {
    return (
      <Layout>
        <div className="p-8 text-center">
          <h2 className="text-2xl font-bold">Usuário não encontrado</h2>
          <p className="text-x-light-secondary dark:text-x-dark-secondary mt-2">@{username}</p>
        </div>
      </Layout>
    );
  }

  const isOwnProfile = currentUser?.id === user.id;
  const isFollowing = currentUser?.following.includes(user.id);

  const userPosts = posts.filter(p => p.authorId === user.id);
  const likedPosts = posts.filter(p => p.likes.includes(user.id));

  const displayPosts = activeTab === 'posts' ? userPosts
    : activeTab === 'likes' ? likedPosts
    : userPosts;

  const handleStartEdit = () => {
    setEditBio(user.bio);
    setEditDisplayName(user.displayName);
    setEditLocation(user.location || '');
    setEditWebsite(user.website || '');
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    updateProfile({
      bio: editBio,
      displayName: editDisplayName,
      location: editLocation || undefined,
      website: editWebsite || undefined,
    });
    setIsEditing(false);
  };

  return (
    <Layout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-6 px-4 py-2">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -m-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold">{user.displayName}</h1>
            <p className="text-xs text-x-light-secondary dark:text-x-dark-secondary">
              {userPosts.length} posts
            </p>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className={`h-32 sm:h-48 bg-gradient-to-r ${getBannerGradient(user.id)}`} />

      {/* Profile Info */}
      <div className="px-4 relative">
        {/* Avatar */}
        <div className="relative -mt-12 sm:-mt-16 mb-3">
          <img
            src={getAvatarUrl(user)}
            alt={user.displayName}
            className="w-20 h-20 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-black object-cover"
          />
        </div>

        {/* Actions */}
        <div className="absolute right-4 top-3">
          {isOwnProfile ? (
            <button
              onClick={handleStartEdit}
              className="border border-x-light-border dark:border-x-dark-border rounded-full px-4 py-1.5 font-bold text-sm hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              Editar perfil
            </button>
          ) : (
            <button
              onClick={() => isFollowing ? unfollowUser(user.id) : followUser(user.id)}
              className={`rounded-full px-5 py-1.5 font-bold text-sm transition-colors ${
                isFollowing
                  ? 'border border-x-light-border dark:border-x-dark-border hover:border-red-500 hover:text-red-500 hover:bg-red-500/10'
                  : 'bg-x-light-text dark:bg-x-dark-text text-white dark:text-black hover:opacity-90'
              }`}
            >
              {isFollowing ? 'Seguindo' : 'Seguir'}
            </button>
          )}
        </div>

        {/* Name */}
        <div className="mt-1">
          <h2 className="text-xl font-extrabold flex items-center gap-1">
            {user.displayName}
            {user.verified && <span className="text-x-blue">✓</span>}
          </h2>
          <p className="text-x-light-secondary dark:text-x-dark-secondary">@{user.username}</p>
        </div>

        {/* Bio */}
        <p className="mt-3 text-[15px] whitespace-pre-wrap">{user.bio}</p>

        {/* Meta */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-x-light-secondary dark:text-x-dark-secondary">
          {user.location && (
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              {user.location}
            </span>
          )}
          {user.website && (
            <span className="flex items-center gap-1 text-x-blue">
              <LinkIcon size={14} />
              {user.website}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {formatJoinDate(user.joinedAt)}
          </span>
        </div>

        {/* Stats */}
        <div className="flex gap-4 mt-3 text-sm">
          <button onClick={() => navigate(`/profile/${user.username}/following`)} className="hover:underline">
            <span className="font-bold">{user.following.length}</span>{' '}
            <span className="text-x-light-secondary dark:text-x-dark-secondary">Seguindo</span>
          </button>
          <button onClick={() => navigate(`/profile/${user.username}/followers`)} className="hover:underline">
            <span className="font-bold">{user.followers.length}</span>{' '}
            <span className="text-x-light-secondary dark:text-x-dark-secondary">Seguidores</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-x-light-border dark:border-x-dark-border mt-4">
        {(['posts', 'replies', 'likes'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 text-center text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative ${
              activeTab !== tab ? 'text-x-light-secondary dark:text-x-dark-secondary' : ''
            }`}
          >
            {tab === 'posts' ? 'Posts' : tab === 'replies' ? 'Respostas' : 'Curtidas'}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-x-blue rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Posts */}
      {displayPosts.length === 0 ? (
        <div className="p-8 text-center text-x-light-secondary dark:text-x-dark-secondary">
          <p className="text-lg font-bold">Nenhum post ainda</p>
        </div>
      ) : (
        displayPosts.map(post => <PostCard key={post.id} post={post} />)
      )}

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-x-dark-surface rounded-2xl w-full max-w-[600px] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-x-light-border dark:border-x-dark-border">
              <div className="flex items-center gap-4">
                <button onClick={() => setIsEditing(false)} className="text-xl">&times;</button>
                <h2 className="text-xl font-bold">Editar perfil</h2>
              </div>
              <button
                onClick={handleSaveEdit}
                className="bg-x-light-text dark:bg-x-dark-text text-white dark:text-black font-bold rounded-full px-4 py-1.5 text-sm"
              >
                Salvar
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="text-sm text-x-light-secondary dark:text-x-dark-secondary">Nome</label>
                <input
                  type="text"
                  value={editDisplayName}
                  onChange={e => setEditDisplayName(e.target.value)}
                  className="w-full bg-transparent border border-x-light-border dark:border-x-dark-border rounded-md px-3 py-2 mt-1 outline-none focus:border-x-blue"
                />
              </div>
              <div>
                <label className="text-sm text-x-light-secondary dark:text-x-dark-secondary">Bio</label>
                <textarea
                  value={editBio}
                  onChange={e => setEditBio(e.target.value)}
                  rows={3}
                  className="w-full bg-transparent border border-x-light-border dark:border-x-dark-border rounded-md px-3 py-2 mt-1 outline-none focus:border-x-blue resize-none"
                />
              </div>
              <div>
                <label className="text-sm text-x-light-secondary dark:text-x-dark-secondary">Localização</label>
                <input
                  type="text"
                  value={editLocation}
                  onChange={e => setEditLocation(e.target.value)}
                  className="w-full bg-transparent border border-x-light-border dark:border-x-dark-border rounded-md px-3 py-2 mt-1 outline-none focus:border-x-blue"
                />
              </div>
              <div>
                <label className="text-sm text-x-light-secondary dark:text-x-dark-secondary">Website</label>
                <input
                  type="text"
                  value={editWebsite}
                  onChange={e => setEditWebsite(e.target.value)}
                  className="w-full bg-transparent border border-x-light-border dark:border-x-dark-border rounded-md px-3 py-2 mt-1 outline-none focus:border-x-blue"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="h-20" />
    </Layout>
  );
}
