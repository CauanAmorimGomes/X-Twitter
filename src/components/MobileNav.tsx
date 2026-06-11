import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, Bell, User } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function MobileNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, getUnreadNotificationCount } = useStore();
  const unreadCount = getUnreadNotificationCount();

  const items = [
    { icon: Home, path: '/home' },
    { icon: Search, path: '/explore' },
    { icon: Bell, path: '/notifications', badge: unreadCount },
    { icon: User, path: `/profile/${currentUser?.username}` },
  ];

  return (
    <nav className="bg-white/80 dark:bg-black/80 backdrop-blur-lg border-t border-x-light-border dark:border-x-dark-border">
      <div className="flex items-center justify-around py-2">
        {items.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="p-3 relative"
            >
              <item.icon
                size={24}
                className={isActive ? 'stroke-[2.5px]' : 'stroke-[1.5px] text-x-light-secondary dark:text-x-dark-secondary'}
              />
              {item.badge && item.badge > 0 && (
                <span className="absolute top-1 right-1 bg-x-blue text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
