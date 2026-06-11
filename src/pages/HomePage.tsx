import { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import Layout from '../components/Layout';
import PostCard from '../components/PostCard';
import ComposeBox from '../components/ComposeBox';
import { useStore } from '../store/useStore';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'forYou' | 'following'>('forYou');
  const [visibleCount, setVisibleCount] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);
  const { posts, currentUser } = useStore();

  const filteredPosts = activeTab === 'forYou'
    ? posts
    : posts.filter(p => currentUser?.following.includes(p.authorId) || p.authorId === currentUser?.id);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    // Simulate loading delay
    setTimeout(() => {
      setVisibleCount(prev => prev + 5);
      setIsLoading(false);
    }, 500);
  }, [isLoading, hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <Layout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold">Início</h1>
          <button className="p-2 -m-2 rounded-full hover:bg-x-light-border dark:hover:bg-x-dark-surface transition-colors">
            <Sparkles size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-x-light-border dark:border-x-dark-border">
          <button
            onClick={() => { setActiveTab('forYou'); setVisibleCount(5); }}
            className={`flex-1 py-4 text-center font-bold text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative ${activeTab === 'forYou' ? '' : 'text-x-light-secondary dark:text-x-dark-secondary'}`}
          >
            Para você
            {activeTab === 'forYou' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-x-blue rounded-full" />
            )}
          </button>
          <button
            onClick={() => { setActiveTab('following'); setVisibleCount(5); }}
            className={`flex-1 py-4 text-center font-bold text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative ${activeTab === 'following' ? '' : 'text-x-light-secondary dark:text-x-dark-secondary'}`}
          >
            Seguindo
            {activeTab === 'following' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-x-blue rounded-full" />
            )}
          </button>
        </div>
      </div>

      {/* Compose */}
      <div className="hidden sm:block">
        <ComposeBox />
      </div>

      {/* Posts */}
      {visiblePosts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}

      {/* Loading / Infinite scroll trigger */}
      <div ref={observerRef} className="py-8 flex justify-center">
        {isLoading && (
          <div className="w-6 h-6 border-2 border-x-blue border-t-transparent rounded-full animate-spin" />
        )}
        {!hasMore && visiblePosts.length > 0 && (
          <p className="text-x-light-secondary dark:text-x-dark-secondary text-sm">
            Você viu todas as postagens 🎉
          </p>
        )}
      </div>

      {/* Mobile FAB */}
      <div className="sm:hidden fixed bottom-20 right-4 z-40">
        <button
          onClick={() => {
            const el = document.getElementById('mobile-compose');
            if (el) el.classList.toggle('hidden');
          }}
          className="bg-x-blue text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-x-blue-hover transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23 3c-6.62-.1-10.38 2.421-13.05 6.03C7.29 12.61 6 17.331 6 22h2c0-1.007.07-2.012.19-3H12c4.1 0 7.48-3.082 7.94-7.054C22.79 8.016 23.5 5 23 3zM12 17H8.55c.57-2.512 1.57-4.851 3-6.78 2.16-2.912 5.29-4.911 9.45-5.187C20.95 8.079 19.88 11 16 13.5L14.5 15H12z"/>
          </svg>
        </button>
      </div>

      {/* Mobile Compose Modal */}
      <div id="mobile-compose" className="hidden sm:hidden fixed inset-0 z-50 bg-white dark:bg-black">
        <div className="flex items-center justify-between p-3 border-b border-x-light-border dark:border-x-dark-border">
          <button
            onClick={() => document.getElementById('mobile-compose')?.classList.add('hidden')}
            className="text-sm"
          >
            Cancelar
          </button>
          <span className="font-bold">Nova Postagem</span>
          <div className="w-16" />
        </div>
        <ComposeBox onPost={() => document.getElementById('mobile-compose')?.classList.add('hidden')} />
      </div>
    </Layout>
  );
}
