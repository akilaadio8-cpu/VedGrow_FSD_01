import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { imageUrl } from '../../utils/constants';
import useScrollReveal from '../../hooks/useScrollReveal';

export default function BlogCard({ blog, index = 0 }) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${index > 0 ? `reveal-delay-${Math.min(index, 5)}` : ''}`}
    >
      <Link
        to={`/blogs/${blog.slug}`}
        className="tilt-card group block bg-dark-800/50 sketch-border rounded-xl overflow-hidden hover:border-dark-600 hover:bg-dark-800 transition-all"
      >
        {blog.coverImage && (
          <div className="overflow-hidden">
            <img
              src={imageUrl(blog.coverImage)}
              alt={blog.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => { e.target.style.display = 'none' }}
            />
          </div>
        )}
        <div className="p-4">
          <div className="flex items-center gap-2 text-xs text-dark-500 mb-2">
            {blog.category && (
              <span className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">
                {blog.category.name}
              </span>
            )}
            <span>{dayjs(blog.publishedAt || blog.createdAt).format('MMM D, YYYY')}</span>
            <span>{blog.readingTime} min read</span>
          </div>
          <h3 className="sketch-heading text-xl text-dark-100 mb-1 line-clamp-2 group-hover:text-blue-500 transition-colors">
            {blog.title}
          </h3>
          {blog.excerpt && (
            <p className="text-sm text-dark-400 line-clamp-2">{blog.excerpt}</p>
          )}
        </div>
      </Link>
    </div>
  );
}
