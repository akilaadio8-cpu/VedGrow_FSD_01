import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTag } from '../../api/tagApi';
import { getBlogs } from '../../api/blogApi';
import BlogCard from '../../components/blog/BlogCard';
import SeoMeta from '../../components/common/SeoMeta';
import Reveal from '../../components/common/Reveal';
import { CardSkeleton } from '../../components/common/Skeleton';

export default function TagPage() {
  const { slug } = useParams();
  const [tag, setTag] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const tagRes = await getTag(slug);
        setTag(tagRes.data.data);
        const blogRes = await getBlogs({ tag: tagRes.data.data._id, limit: 50, sort: '-publishedAt' });
        setBlogs(blogRes.data.data);
      } catch {
        setTag(null);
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

  if (!tag) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-dark-500 mb-4">Tag not found.</p>
        <Link to="/blogs" className="text-blue-400 hover:underline">All blogs</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/blogs" className="text-blue-400 hover:underline text-sm mb-4 inline-block">
        &larr; All blogs
      </Link>
      <SeoMeta title={`#${tag.name}`} description={`Blogs tagged with ${tag.name}`} />
      <Reveal>
        <h1 className="sketch-heading text-4xl text-dark-100 mb-6">#{tag.name}</h1>
      </Reveal>
      {blogs.length === 0 ? (
        <p className="text-dark-500">No blogs with this tag.</p>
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
