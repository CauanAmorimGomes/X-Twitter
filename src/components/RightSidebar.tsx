import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useStore } from '../store/useStore';
import { trendingHashtags, getAvatarUrl } from '../data/mockData';
import { formatCount } from '../utils/formatTime';

export default function RightSidebar() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { users, currentUser } = useStore();

  const whoToFollow = users
    .filter(u => u.id !== currentUser?.id && !currentUser?.following.includes(u.id))
    .slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="fixed w-[350px] h-screen overflow-y-auto hide-scrollbar py-2 pl-6 pr-4">
      {/* Search */}
      <form onSubmit={handleSearch} className="sticky top-0 pt-1 pb-3 bg-white dark:bg-black z-10">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-x-light-secondary dark:text-x-dark-secondary" size={18} />
          <input
            type="text"
            placeholder="Pesquisar"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-x-light-surface dark:bg-x-dark-surface rounded-full py-3 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-x-blue focus:bg-white dark:focus:bg-black border border-transparent focus:border-x-blue transition-all"
          />
        </div>
      </form>

      {/* Trending */}
      <div className="bg-x-light-surface dark:bg-x-dark-surface rounded-2xl mb-4 overflow-hidden">
        <h2 className="font-extrabold text-xl px-4 py-3">Tendências</h2>
        {trendingHashtags.slice(0, 5).map((trend, i) => (
          <button
            key={trend.tag}
            onClick={() => navigate(`/hashtags/${trend.tag}`)}
            className="w-full text-left px-4 py-3 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <p className="text-xs text-x-light-secondary dark:text-x-dark-secondary">
              {i + 1} · Tendência
            </p>
            <p className="font-bold">#{trend.tag}</p>
            <p className="text-xs text-x-light-secondary dark:text-x-dark-secondary">
              {formatCount(trend.count)} posts
            </p>
          </button>
        ))}
        <button
          onClick={() => navigate('/hashtags')}
          className="w-full text-left px-4 py-3 text-x-blue hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        >
          Mostrar mais
        </button>
      </div>

      {/* Who to follow */}
      {whoToFollow.length > 0 && (
        <div className="bg-x-light-surface dark:bg-x-dark-surface rounded-2xl overflow-hidden">
          <h2 className="font-extrabold text-xl px-4 py-3">Quem seguir</h2>
          {whoToFollow.map(user => (
            <WhoToFollowItem key={user.id} user={user} />
          ))}
          <button
            onClick={() => navigate('/explore')}
            className="w-full text-left px-4 py-3 text-x-blue hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            Mostrar mais
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="px-4 py-4 text-xs text-x-light-secondary dark:text-x-dark-secondary space-x-2 flex flex-wrap">
        <span>Termos de Serviço</span>
        <span>Política de Privacidade</span>
        <span>Acessibilidade</span>
        <span>© 2025 X Clone</span>
      </div>
    </div>
  );
}

function WhoToFollowItem({ user }: { user: import('../types').User }) {
  const navigate = useNavigate();
  const { followUser, currentUser } = useStore();
  const isFollowing = currentUser?.following.includes(user.id);

  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
      <button onClick={() => navigate(`/profile/${user.username}`)}>
        <img
          src={getAvatarUrl(user)}
          alt={user.displayName}
          className="w-10 h-10 rounded-full object-cover"
        />
      </button>
      <div className="flex-1 min-w-0">
        <button
          onClick={() => navigate(`/profile/${user.username}`)}
          className="text-left"
        >
          <p className="font-bold text-sm truncate hover:underline">
            {user.displayName}
            {user.verified && <span className="text-x-blue ml-1">✓</span>}
          </p>
          <p className="text-x-light-secondary dark:text-x-dark-secondary text-sm truncate">
            @{user.username}
          </p>
        </button>
      </div>
      {!isFollowing && (
        <button
          onClick={() => followUser(user.id)}
          className="bg-x-light-text dark:bg-x-dark-text text-white dark:text-black font-bold text-sm rounded-full px-4 py-1.5 hover:opacity-90 transition-opacity"
        >
          Seguir
        </button>
      )}
    </div>
  );
}
