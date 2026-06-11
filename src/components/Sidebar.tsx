import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, Bell, Mail, User, Settings, Feather, LogOut, Hash } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, logout, getUnreadNotificationCount } = useStore();
  const unreadCount = getUnreadNotificationCount();

  const navItems = [
    { icon: Home, label: 'Início', path: '/home' },
    { icon: Search, label: 'Explorar', path: '/explore' },
    { icon: Hash, label: 'Hashtags', path: '/hashtags' },
    { icon: Bell, label: 'Notificações', path: '/notifications', badge: unreadCount },
    { icon: Mail, label: 'Mensagens', path: '/messages' },
    { icon: User, label: 'Perfil', path: `/profile/${currentUser?.username}` },
    { icon: Settings, label: 'Configurações', path: '/settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="fixed h-screen flex flex-col justify-between py-2 px-2 xl:px-4 w-[88px] xl:w-[275px]">
      <div className="space-y-1">
        {/* Logo */}
        <button
          onClick={() => navigate('/home')}
          className="flex items-center justify-center xl:justify-start p-3 rounded-full hover:bg-x-light-border dark:hover:bg-x-dark-surface transition-colors"
        >
          <span className="text-2xl font-bold">𝕏</span>
        </button>

        {/* Nav Items */}
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path === '/home' && location.pathname === '/');
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex items-center gap-4 p-3 rounded-full hover:bg-x-light-border dark:hover:bg-x-dark-surface transition-colors w-full group"
            >
              <div className="relative">
                <item.icon
                  size={26}
                  className={isActive ? 'stroke-[2.5px]' : 'stroke-[1.5px]'}
                />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-x-blue text-white text-[11px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </div>
              <span className={`hidden xl:block text-xl ${isActive ? 'font-bold' : 'font-normal'}`}>
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Post Button */}
        <button
          onClick={() => navigate('/compose')}
          className="mt-4 w-full bg-x-blue hover:bg-x-blue-hover text-white font-bold rounded-full transition-colors xl:py-3 xl:px-6 p-3 flex items-center justify-center"
        >
          <Feather size={22} className="xl:hidden" />
          <span className="hidden xl:block text-lg">Postar</span>
        </button>
      </div>

      {/* User Profile */}
      {currentUser && (
        <div className="mb-2">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 rounded-full hover:bg-x-light-border dark:hover:bg-x-dark-surface transition-colors w-full"
          >
            <img
              src={getAvatarUrl(currentUser)}
              alt={currentUser.displayName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="hidden xl:flex flex-col items-start flex-1 min-w-0">
              <span className="font-bold text-sm truncate max-w-full">{currentUser.displayName}</span>
              <span className="text-x-light-secondary dark:text-x-dark-secondary text-sm truncate max-w-full">
                @{currentUser.username}
              </span>
            </div>
            <LogOut size={18} className="hidden xl:block text-x-light-secondary dark:text-x-dark-secondary" />
          </button>
        </div>
      )}
    </div>
  );
}
