import { useNavigate } from 'react-router-dom';
import { Heart, Repeat2, MessageCircle, UserPlus, CheckCheck } from 'lucide-react';
import Layout from '../components/Layout';
import { useStore } from '../store/useStore';
import { getAvatarUrl } from '../data/mockData';
import { formatTimeAgo } from '../utils/formatTime';

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { notifications, currentUser, getUserById, markNotificationRead, markAllNotificationsRead } = useStore();

  const myNotifications = notifications
    .filter(n => n.toUserId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const unreadCount = myNotifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'like': return <Heart size={18} className="text-x-pink fill-x-pink" />;
      case 'retweet': return <Repeat2 size={18} className="text-x-green" />;
      case 'comment': return <MessageCircle size={18} className="text-x-blue" />;
      case 'follow': return <UserPlus size={18} className="text-x-blue" />;
      default: return null;
    }
  };

  const getMessage = (type: string) => {
    switch (type) {
      case 'like': return 'curtiu seu post';
      case 'retweet': return 'retweetou seu post';
      case 'comment': return 'comentou no seu post';
      case 'follow': return 'começou a seguir você';
      default: return '';
    }
  };

  return (
    <Layout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold">Notificações</h1>
          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="flex items-center gap-1 text-x-blue text-sm hover:underline"
            >
              <CheckCheck size={16} />
              Marcar todas como lidas
            </button>
          )}
        </div>
      </div>

      {/* Notifications */}
      {myNotifications.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-xl font-bold">Nenhuma notificação</p>
          <p className="text-x-light-secondary dark:text-x-dark-secondary mt-1">
            Quando alguém interagir com você, aparecerá aqui.
          </p>
        </div>
      ) : (
        myNotifications.map(notification => {
          const fromUser = getUserById(notification.fromUserId);
          if (!fromUser) return null;

          return (
            <button
              key={notification.id}
              onClick={() => {
                markNotificationRead(notification.id);
                if (notification.type === 'follow') {
                  navigate(`/profile/${fromUser.username}`);
                } else if (notification.postId) {
                  navigate(`/post/${notification.postId}`);
                }
              }}
              className={`w-full text-left flex gap-3 px-4 py-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors border-b border-x-light-border dark:border-x-dark-border animate-fade-in ${
                !notification.read ? 'bg-x-blue/5' : ''
              }`}
            >
              <div className="mt-1 shrink-0 w-8 flex justify-center">
                {getIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <img
                    src={getAvatarUrl(fromUser)}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover"
                  />
                </div>
                <p className="mt-1 text-[15px]">
                  <span className="font-bold">{fromUser.displayName}</span>{' '}
                  <span className="text-x-light-secondary dark:text-x-dark-secondary">
                    {getMessage(notification.type)}
                  </span>
                </p>
                <p className="text-xs text-x-light-secondary dark:text-x-dark-secondary mt-0.5">
                  {formatTimeAgo(notification.createdAt)}
                </p>
              </div>
              {!notification.read && (
                <div className="w-2 h-2 bg-x-blue rounded-full mt-2 shrink-0" />
              )}
            </button>
          );
        })
      )}

      <div className="h-20" />
    </Layout>
  );
}
