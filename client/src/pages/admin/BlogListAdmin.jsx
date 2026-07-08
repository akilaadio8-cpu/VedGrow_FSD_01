import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getAllBlogsAdmin, deleteBlog, toggleBlogStatus } from '../../api/blogApi';
import { imageUrl } from '../../utils/constants';
import dayjs from 'dayjs';
import Reveal from '../../components/common/Reveal';

export default function BlogListAdmin() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      const { data } = await getAllBlogsAdmin();
      setBlogs(data.data);
    } catch {
      toast.error('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this blog permanently?')) return;
    try {
      await deleteBlog(id);
      toast.success('Blog deleted');
      fetchBlogs();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleToggle = async (id) => {
    try {
      const { data } = await toggleBlogStatus(id);
      toast.success(`Blog ${data.data.status}`);
      fetchBlogs();
    } catch {
      toast.error('Failed to toggle status');
    }
  };

  if (loading) {
    return <div className="text-dark-500">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Reveal>
        <h2 className="sketch-heading text-3xl text-dark-100">Blogs</h2>
        </Reveal>
        <Link
          to="/admin/blogs/create"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
        >
          Create Blog
        </Link>
      </div>

      <div className="bg-dark-900 border border-dark-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-dark-800">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium text-dark-400">Cover</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-dark-400">Title</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-dark-400">Category</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-dark-400">Status</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-dark-400">Date</th>
              <th className="text-right px-4 py-3 text-sm font-medium text-dark-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700">
            {blogs.map((blog) => (
              <tr key={blog._id} className="hover:bg-dark-800/50">
                <td className="px-4 py-3">
                  {blog.coverImage ? (
                    <img
                      src={imageUrl(blog.coverImage)}
                      alt={blog.title}
                      className="h-10 w-16 object-cover rounded sketch-border"
                      onError={(e) => { e.target.style.display = 'none' }}
                    />
                  ) : (
                    <span className="text-dark-600 text-xs">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-dark-100 max-w-xs truncate">
                  {blog.title}
                </td>
                <td className="px-4 py-3 text-sm text-dark-500">
                  {blog.category?.name || '—'}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      blog.status === 'published'
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-yellow-500/10 text-yellow-400'
                    }`}
                  >
                    {blog.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-dark-500">
                  {dayjs(blog.createdAt).format('MMM D, YYYY')}
                </td>
                <td className="px-4 py-3 text-sm text-right space-x-2">
                  <button
                    onClick={() => handleToggle(blog._id)}
                    className="text-yellow-400 hover:text-yellow-300"
                  >
                    {blog.status === 'published' ? 'Draft' : 'Publish'}
                  </button>
                  <Link
                    to={`/admin/blogs/edit/${blog._id}`}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {blogs.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-dark-500">
                  No blogs yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
