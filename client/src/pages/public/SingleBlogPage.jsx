import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { getBlogBySlug } from '../../api/blogApi';
import { imageUrl } from '../../utils/constants';
import SeoMeta from '../../components/common/SeoMeta';
import Reveal from '../../components/common/Reveal';
import { ArticleSkeleton } from '../../components/common/Skeleton';

export default function SingleBlogPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogBySlug(slug)
      .then(({ data }) => setBlog(data.data))
      .catch(() => setBlog(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <ArticleSkeleton />;
  }

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center">
        <p className="text-dark-500 mb-4">Blog not found.</p>
        <Link to="/blogs" className="text-blue-400 hover:underline">Back to blogs</Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <SeoMeta title={blog.title} description={blog.excerpt || blog.title} />
      <Link to="/blogs" className="text-blue-400 hover:underline text-sm mb-4 inline-block">
        &larr; Back to blogs
      </Link>

      <Reveal>
      {blog.coverImage && (
        <img
          src={imageUrl(blog.coverImage)}
          alt={blog.title}
          className="w-full h-64 md:h-80 object-cover rounded-xl mb-6"
          onError={(e) => { e.target.style.display = 'none' }}
        />
      )}

      <h1 className="sketch-heading text-4xl md:text-5xl text-dark-100 mb-4">{blog.title}</h1>

      <div className="flex items-center gap-3 text-sm text-dark-400 mb-6 flex-wrap">
        {blog.category && (
          <Link
            to={`/category/${blog.category.slug}`}
            className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded hover:bg-blue-500/20"
          >
            {blog.category.name}
          </Link>
        )}
        <span>{dayjs(blog.publishedAt || blog.createdAt).format('MMMM D, YYYY')}</span>
        <span>{blog.readingTime} min read</span>
        <span>{blog.views} views</span>
      </div>

      {blog.tags && blog.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-6">
          {blog.tags.map((tag) => (
            <Link
              key={tag._id}
              to={`/tag/${tag.slug}`}
              className="text-xs bg-dark-800 text-dark-400 px-2 py-0.5 rounded hover:bg-dark-700"
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      )}

      {blog.excerpt && (
        <p className="text-lg text-dark-400 italic mb-6">{blog.excerpt}</p>
      )}

      <div
        className="prose prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </Reveal>
    </article>
  );
}
