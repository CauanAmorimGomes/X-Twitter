import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout';
import PostCard from '../components/PostCard';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';

export default function ExplorePage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<'users' | 'posts'>('users');
  const navigate = useNavigate();
  const { users, posts, currentUser, followUser, unfollowUser } = useStore();

  const filteredUsers = useMemo(() => {
    if (!query.trim()) return users.filter(u => u.id !== currentUser?.id);
    const q = query.toLowerCase();
    return users.filter(u =>
      u.id !== currentUser?.id && (
        u.username.toLowerCase().includes(q) ||
        u.displayName.toLowerCase().includes(q) ||
        u.bio.toLowerCase().includes(q)
      )
    );
  }, [query, users, currentUser]);

  const filteredPosts = useMemo(() => {
    if (!query.trim()) return posts;
    const q = query.toLowerCase();
    return posts.filter(p =>
      p.content.toLowerCase().includes(q) ||
      p.hashtags.some(h => h.includes(q))
    );
  }, [query, posts]);

  return (
    <Layout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-3 px-4 py-2">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -m-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors sm:hidden"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-x-light-secondary dark:text-x-dark-secondary" size={18} />
            <input
              type="text"
              placeholder="Pesquisar usuários e posts"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-x-light-surface dark:bg-x-dark-surface rounded-full py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-x-blue focus:bg-white dark:focus:bg-black border border-transparent focus:border-x-blue transition-all"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-x-light-border dark:border-x-dark-border">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 py-3 text-center text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative ${activeTab !== 'users' ? 'text-x-light-secondary dark:text-x-dark-secondary' : ''}`}
          >
            Usuários
            {activeTab === 'users' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-x-blue rounded-full" />}
          </button>
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 py-3 text-center text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative ${activeTab !== 'posts' ? 'text-x-light-secondary dark:text-x-dark-secondary' : ''}`}
          >
            Posts
            {activeTab === 'posts' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-x-blue rounded-full" />}
          </button>
        </div>
      </div>

      {/* Results */}
      {activeTab === 'users' ? (
        filteredUsers.length === 0 ? (
          <div className="p-8 text-center text-x-light-secondary dark:text-x-dark-secondary">
            <p className="text-lg font-bold">Nenhum usuário encontrado</p>
            <p className="text-sm mt-1">Tente outra busca</p>
          </div>
        ) : (
          filteredUsers.map(user => {
            const isFollowing = currentUser?.following.includes(user.id);
            return (
              <div
                key={user.id}
                className="flex items-center gap-3 px-4 py-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors cursor-pointer animate-fade-in"
                onClick={() => navigate(`/profile/${user.username}`)}
              >
                <img src={getAvatarUrl(user)} alt="" className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[15px] flex items-center gap-1">
                    {user.displayName}
                    {user.verified && <span className="text-x-blue">✓</span>}
                  </p>
                  <p className="text-x-light-secondary dark:text-x-dark-secondary text-sm">@{user.username}</p>
                  <p className="text-sm mt-0.5 truncate">{user.bio}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    isFollowing ? unfollowUser(user.id) : followUser(user.id);
                  }}
                  className={`rounded-full px-4 py-1.5 font-bold text-sm shrink-0 transition-colors ${
                    isFollowing
                      ? 'border border-x-light-border dark:border-x-dark-border hover:border-red-500 hover:text-red-500'
                      : 'bg-x-light-text dark:bg-x-dark-text text-white dark:text-black hover:opacity-90'
                  }`}
                >
                  {isFollowing ? 'Seguindo' : 'Seguir'}
                </button>
              </div>
            );
          })
        )
      ) : (
        filteredPosts.length === 0 ? (
          <div className="p-8 text-center text-x-light-secondary dark:text-x-dark-secondary">
            <p className="text-lg font-bold">Nenhum post encontrado</p>
            <p className="text-sm mt-1">Tente outra busca</p>
          </div>
        ) : (
          filteredPosts.map(post => <PostCard key={post.id} post={post} />)
        )
      )}

      <div className="h-20" />
    </Layout>
  );
}
