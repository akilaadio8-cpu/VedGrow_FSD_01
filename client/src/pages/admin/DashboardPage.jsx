import { useState, useEffect } from 'react';
import { getStats } from '../../api/dashboardApi';
import Reveal from '../../components/common/Reveal';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats()
      .then(({ data }) => setStats(data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-dark-500">Loading...</div>;
  }

  const cards = [
    { label: 'Total Blogs', value: stats?.totalBlogs || 0, color: 'bg-blue-500' },
    { label: 'Published', value: stats?.publishedBlogs || 0, color: 'bg-green-500' },
    { label: 'Drafts', value: stats?.draftBlogs || 0, color: 'bg-yellow-500' },
    { label: 'Total Views', value: stats?.totalViews || 0, color: 'bg-purple-500' },
    { label: 'Categories', value: stats?.totalCategories || 0, color: 'bg-indigo-500' },
    { label: 'Tags', value: stats?.totalTags || 0, color: 'bg-pink-500' },
  ];

  return (
    <div>
      <Reveal>
        <h2 className="sketch-heading text-3xl text-dark-100 mb-6">Dashboard</h2>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card, i) => (
          <Reveal key={card.label} delay={i + 1}>
          <div className="bg-dark-800/50 sketch-border rounded-xl p-6">
            <div className={`w-3 h-3 rounded-full ${card.color} mb-2`} />
            <p className="text-3xl font-bold text-dark-100">{card.value}</p>
            <p className="text-sm text-dark-400 mt-1">{card.label}</p>
          </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
