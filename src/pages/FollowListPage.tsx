import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Layout from '../components/Layout';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';

export default function FollowListPage() {
  const { username, type } = useParams<{ username: string; type: string }>();
  const navigate = useNavigate();
  const { users, currentUser, followUser, unfollowUser } = useStore();
  const [activeTab, setActiveTab] = useState<'followers' | 'following'>(
    type === 'following' ? 'following' : 'followers'
  );

  const user = users.find(u => u.username === username);
  if (!user) {
    return (
      <Layout>
        <div className="p-8 text-center">
          <p className="text-xl font-bold">Usuário não encontrado</p>
        </div>
      </Layout>
    );
  }

  const listIds = activeTab === 'followers' ? user.followers : user.following;
  const listUsers = listIds
    .map(id => users.find(u => u.id === id))
    .filter(Boolean) as typeof users;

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
            <p className="text-xs text-x-light-secondary dark:text-x-dark-secondary">@{user.username}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-x-light-border dark:border-x-dark-border">
          <button
            onClick={() => setActiveTab('followers')}
            className={`flex-1 py-3 text-center text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative ${activeTab !== 'followers' ? 'text-x-light-secondary dark:text-x-dark-secondary' : ''}`}
          >
            Seguidores
            {activeTab === 'followers' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-x-blue rounded-full" />}
          </button>
          <button
            onClick={() => setActiveTab('following')}
            className={`flex-1 py-3 text-center text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative ${activeTab !== 'following' ? 'text-x-light-secondary dark:text-x-dark-secondary' : ''}`}
          >
            Seguindo
            {activeTab === 'following' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-x-blue rounded-full" />}
          </button>
        </div>
      </div>

      {/* List */}
      {listUsers.length === 0 ? (
        <div className="p-8 text-center text-x-light-secondary dark:text-x-dark-secondary">
          <p className="text-lg font-bold">
            {activeTab === 'followers' ? 'Nenhum seguidor' : 'Não segue ninguém'}
          </p>
        </div>
      ) : (
        listUsers.map(u => {
          const isFollowing = currentUser?.following.includes(u.id);
          const isSelf = currentUser?.id === u.id;
          return (
            <div
              key={u.id}
              className="flex items-center gap-3 px-4 py-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors cursor-pointer border-b border-x-light-border dark:border-x-dark-border"
              onClick={() => navigate(`/profile/${u.username}`)}
            >
              <img src={getAvatarUrl(u)} alt="" className="w-12 h-12 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[15px] flex items-center gap-1">
                  {u.displayName}
                  {u.verified && <span className="text-x-blue">✓</span>}
                </p>
                <p className="text-x-light-secondary dark:text-x-dark-secondary text-sm">@{u.username}</p>
                <p className="text-sm mt-0.5 truncate">{u.bio}</p>
              </div>
              {!isSelf && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    isFollowing ? unfollowUser(u.id) : followUser(u.id);
                  }}
                  className={`rounded-full px-4 py-1.5 font-bold text-sm shrink-0 transition-colors ${
                    isFollowing
                      ? 'border border-x-light-border dark:border-x-dark-border hover:border-red-500 hover:text-red-500'
                      : 'bg-x-light-text dark:bg-x-dark-text text-white dark:text-black hover:opacity-90'
                  }`}
                >
                  {isFollowing ? 'Seguindo' : 'Seguir'}
                </button>
              )}
            </div>
          );
        })
      )}

      <div className="h-20" />
    </Layout>
  );
}
