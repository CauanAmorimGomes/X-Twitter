import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Hash, TrendingUp } from 'lucide-react';
import Layout from '../components/Layout';
import PostCard from '../components/PostCard';
import { useStore } from '../store/useStore';
import { trendingHashtags } from '../data/mockData';
import { formatCount } from '../utils/formatTime';

export default function HashtagsPage() {
  const { tag } = useParams<{ tag: string }>();
  const navigate = useNavigate();
  const { posts } = useStore();

  // If a specific tag is selected
  if (tag) {
    const tagPosts = posts.filter(p =>
      p.hashtags.includes(tag.toLowerCase()) ||
      p.content.toLowerCase().includes(`#${tag.toLowerCase()}`)
    );

    return (
      <Layout>
        <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
          <div className="flex items-center gap-6 px-4 py-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -m-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold">#{tag}</h1>
              <p className="text-xs text-x-light-secondary dark:text-x-dark-secondary">
                {tagPosts.length} posts
              </p>
            </div>
          </div>
        </div>

        {tagPosts.length === 0 ? (
          <div className="p-8 text-center text-x-light-secondary dark:text-x-dark-secondary">
            <p className="text-lg font-bold">Nenhum post com #{tag}</p>
          </div>
        ) : (
          tagPosts.map(post => <PostCard key={post.id} post={post} />)
        )}

        <div className="h-20" />
      </Layout>
    );
  }

  // All hashtags
  return (
    <Layout>
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-3 px-4 py-3">
          <TrendingUp size={24} className="text-x-blue" />
          <h1 className="text-xl font-bold">Tendências</h1>
        </div>
      </div>

      {trendingHashtags.map((trend, i) => (
        <button
          key={trend.tag}
          onClick={() => navigate(`/hashtags/${trend.tag}`)}
          className="w-full text-left px-4 py-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors border-b border-x-light-border dark:border-x-dark-border animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-x-light-secondary dark:text-x-dark-secondary">
                {i + 1} · Tendência
              </p>
              <p className="font-bold text-lg flex items-center gap-1">
                <Hash size={18} className="text-x-light-secondary dark:text-x-dark-secondary" />
                {trend.tag}
              </p>
              <p className="text-sm text-x-light-secondary dark:text-x-dark-secondary">
                {formatCount(trend.count)} posts
              </p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-x-blue/20 to-x-purple/20 rounded-xl flex items-center justify-center">
              <TrendingUp size={24} className="text-x-blue" />
            </div>
          </div>
        </button>
      ))}

      <div className="h-20" />
    </Layout>
  );
}
