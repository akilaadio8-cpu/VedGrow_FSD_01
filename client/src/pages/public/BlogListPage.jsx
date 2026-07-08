import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getBlogs } from '../../api/blogApi';
import { getCategories } from '../../api/categoryApi';
import { getTags } from '../../api/tagApi';
import BlogCard from '../../components/blog/BlogCard';
import Pagination from '../../components/common/Pagination';
import SeoMeta from '../../components/common/SeoMeta';
import Reveal from '../../components/common/Reveal';
import { CardSkeleton } from '../../components/common/Skeleton';

export default function BlogListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);

  const page = Number(searchParams.get('page')) || 1;
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const tag = searchParams.get('tag') || '';

  useEffect(() => {
    getCategories().then(({ data }) => setCategories(data.data)).catch(() => {});
    getTags().then(({ data }) => setTags(data.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    getBlogs({ page, limit: 9, search, category, tag, sort: '-publishedAt' })
      .then(({ data }) => {
        setBlogs(data.data);
        setMeta(data.meta);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, search, category, tag]);

  const updateParams = (updates) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) params.set(k, v);
      else params.delete(k);
    });
    if (updates.search !== undefined || updates.category !== undefined || updates.tag !== undefined) {
      params.set('page', '1');
    }
    setSearchParams(params);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <SeoMeta title="All Blogs" description="Browse all blog articles." />
      <Reveal>
        <h1 className="sketch-heading text-4xl text-dark-100 mb-6">All Blogs</h1>
      </Reveal>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search..."
          defaultValue={search}
          onKeyDown={(e) => {
            if (e.key === 'Enter') updateParams({ search: e.target.value });
          }}
          className="flex-1 bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={category}
          onChange={(e) => updateParams({ category: e.target.value })}
          className="bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>{cat.name}</option>
          ))}
        </select>
        <select
          value={tag}
          onChange={(e) => updateParams({ tag: e.target.value })}
          className="bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All tags</option>
          {tags.map((t) => (
            <option key={t._id} value={t._id}>{t.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => <CardSkeleton key={i} />)}
        </div>
      ) : blogs.length === 0 ? (
        <p className="text-dark-500">No blogs found.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
          <Pagination page={meta.page} pages={meta.pages} onPageChange={(p) => updateParams({ page: p })} />
        </>
      )}
    </div>
  );
}
