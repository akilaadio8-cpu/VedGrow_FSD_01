import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategories } from '../../api/categoryApi';
import { getBlogs } from '../../api/blogApi';
import BlogCard from '../../components/blog/BlogCard';
import FallingLeaves from '../../components/common/FallingLeaves';
import SeoMeta from '../../components/common/SeoMeta';
import Reveal from '../../components/common/Reveal';
import { CardSkeleton } from '../../components/common/Skeleton';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [featuredBlog, setFeaturedBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [catRes, blogRes] = await Promise.all([
          getCategories(),
          getBlogs({ limit: 7, sort: '-publishedAt' }),
        ]);
        const blogs = blogRes.data.data;
        setCategories(catRes.data.data);
        setLatestBlogs(blogs);
        setFeaturedBlog(blogs[0] || null);
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <div>
      <SeoMeta title="Home" description="BlogIT ! - Read, learn, and stay inspired." />

      <section className="relative overflow-hidden">
        <FallingLeaves contained />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-dark-950 to-dark-950" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-300/10 rounded-full blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="sketch-heading text-5xl md:text-7xl text-dark-100 leading-tight">
              Read, Learn, and{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-yellow-300">
                Stay Inspired
              </span>
            </h1>
            <p className="mt-4 text-lg text-dark-400 max-w-xl">
              Explore articles on technology, design, and more. Curated content to fuel your curiosity.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/blogs"
                className="btn-glow px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-500 transition-colors"
              >
                Browse Articles
              </Link>
              {categories.length > 0 && (
                <Link
                  to={`/category/${categories[0].slug}`}
                  className="px-6 py-3 border border-dark-600 text-dark-300 rounded-lg font-medium hover:bg-dark-800 hover:text-dark-100 transition-colors"
                >
                  {categories[0].name}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {featuredBlog && !loading && (
        <section className="max-w-6xl mx-auto px-4 pb-8">
          <Reveal>
            <Link
              to={`/blogs/${featuredBlog.slug}`}
              className="tilt-card group block bg-dark-800/50 sketch-border rounded-xl overflow-hidden hover:border-dark-600 transition-all"
            >
              <div className="md:flex items-stretch">
                {featuredBlog.coverImage && (
                  <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                    <img
                      src={featuredBlog.coverImage.startsWith('http') ? featuredBlog.coverImage : `http://localhost:5000/${featuredBlog.coverImage.replace(/^\/+/, '')}`}
                      alt={featuredBlog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.target.style.display = 'none' }}
                    />
                  </div>
                )}
                <div className="p-6 md:p-8 md:w-1/2 flex flex-col justify-center">
                  <span className="sketch-accent text-sm text-blue-400">Featured Post</span>
                  <h2 className="sketch-heading text-3xl text-dark-100 mt-2 group-hover:text-blue-500 transition-colors">
                    {featuredBlog.title}
                  </h2>
                  {featuredBlog.excerpt && (
                    <p className="text-dark-400 mt-3 line-clamp-3">{featuredBlog.excerpt}</p>
                  )}
                  <div className="flex items-center gap-3 text-sm text-dark-500 mt-4">
                    {featuredBlog.category && (
                      <span className="text-blue-400">{featuredBlog.category.name}</span>
                    )}
                    <span>{featuredBlog.readingTime} min read</span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        </section>
      )}

      {categories.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <Reveal>
            <div className="flex items-center justify-between mb-6">
              <h2 className="sketch-heading text-3xl text-dark-100">Categories</h2>
              <Link to="/blogs" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                View all &rarr;
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <Reveal key={cat._id} delay={i + 1}>
                <Link
                  to={`/category/${cat.slug}`}
                  className="tilt-card group bg-dark-800/50 sketch-border rounded-xl p-5 block hover:border-blue-500/50 hover:bg-dark-800 transition-all"
                >
                  <p className="font-semibold text-dark-200 group-hover:text-blue-500 transition-colors">
                    <span className="sketch-heading text-lg">{cat.name}</span>
                  </p>
                  {cat.description && (
                    <p className="text-sm text-dark-500 mt-1 line-clamp-1">{cat.description}</p>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 py-12">
        <Reveal>
          <div className="flex items-center justify-between mb-6">
              <h2 className="sketch-heading text-3xl text-dark-100">Latest Posts</h2>
            <Link to="/blogs" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
              View all &rarr;
            </Link>
          </div>
        </Reveal>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
          </div>
        ) : latestBlogs.length === 0 ? (
          <p className="text-dark-500">No posts yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestBlogs.slice(featuredBlog ? 1 : 0).map((blog, i) => (
              <BlogCard key={blog._id} blog={blog} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
