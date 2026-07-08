import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCategory } from '../../api/categoryApi';
import { getBlogs } from '../../api/blogApi';
import BlogCard from '../../components/blog/BlogCard';
import SeoMeta from '../../components/common/SeoMeta';
import Reveal from '../../components/common/Reveal';
import { CardSkeleton } from '../../components/common/Skeleton';

export default function CategoryPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const catRes = await getCategory(slug);
        setCategory(catRes.data.data);
        const blogRes = await getBlogs({ category: catRes.data.data._id, limit: 50, sort: '-publishedAt' });
        setBlogs(blogRes.data.data);
      } catch {
        setCategory(null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-dark-500 mb-4">Category not found.</p>
        <Link to="/blogs" className="text-blue-400 hover:underline">All blogs</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/blogs" className="text-blue-400 hover:underline text-sm mb-4 inline-block">
        &larr; All blogs
      </Link>
      <SeoMeta title={category.name} description={category.description || `Blogs in ${category.name}`} />
      <Reveal>
        <h1 className="sketch-heading text-4xl text-dark-100 mb-2">{category.name}</h1>
        {category.description && (
          <p className="text-dark-400 mb-6">{category.description}</p>
        )}
      </Reveal>
      {blogs.length === 0 ? (
        <p className="text-dark-500">No blogs in this category.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}
