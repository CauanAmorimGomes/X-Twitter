import { useNavigate } from 'react-router-dom';
import { Mail, Settings, Search } from 'lucide-react';
import Layout from '../components/Layout';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';

export default function MessagesPage() {
  const navigate = useNavigate();
  const { users, currentUser } = useStore();

  const contacts = users.filter(u => 
    u.id !== currentUser?.id && 
    (currentUser?.following.includes(u.id) || currentUser?.followers.includes(u.id))
  );

  return (
    <Layout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold">Mensagens</h1>
          <button className="p-2 -m-2 rounded-full hover:bg-x-light-border dark:hover:bg-x-dark-surface transition-colors">
            <Settings size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-x-light-secondary dark:text-x-dark-secondary" size={16} />
            <input
              type="text"
              placeholder="Pesquisar Mensagens Diretas"
              className="w-full bg-x-light-surface dark:bg-x-dark-surface rounded-full py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-x-blue"
            />
          </div>
        </div>
      </div>

      {contacts.length === 0 ? (
        <div className="p-8 text-center">
          <Mail size={48} className="mx-auto text-x-light-secondary dark:text-x-dark-secondary mb-4" />
          <h2 className="text-2xl font-bold mb-2">Bem-vindo às mensagens!</h2>
          <p className="text-x-light-secondary dark:text-x-dark-secondary max-w-sm mx-auto">
            Envie mensagens privadas para amigos. Siga alguém para começar uma conversa.
          </p>
        </div>
      ) : (
        contacts.map(user => (
          <button
            key={user.id}
            onClick={() => navigate(`/profile/${user.username}`)}
            className="w-full text-left flex items-center gap-3 px-4 py-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors border-b border-x-light-border dark:border-x-dark-border"
          >
            <img
              src={getAvatarUrl(user)}
              alt={user.displayName}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="font-bold text-[15px]">{user.displayName}</span>
                {user.verified && <span className="text-x-blue">✓</span>}
                <span className="text-x-light-secondary dark:text-x-dark-secondary text-sm">@{user.username}</span>
              </div>
              <p className="text-sm text-x-light-secondary dark:text-x-dark-secondary truncate">
                Clique para ver o perfil · Mensagens em breve 💬
              </p>
            </div>
          </button>
        ))
      )}

      <div className="h-20" />
    </Layout>
  );
}
