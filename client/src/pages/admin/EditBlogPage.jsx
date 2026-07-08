import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getAllBlogsAdmin, updateBlog, uploadImage } from '../../api/blogApi';
import { getCategories } from '../../api/categoryApi';
import { getTags } from '../../api/tagApi';
import RichTextEditor from '../../components/blog/RichTextEditor';

export default function EditBlogPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    coverImage: '',
    category: '',
    tags: [],
    status: 'draft',
  });

  useEffect(() => {
    const fetch = async () => {
      try {
        const [catRes, tagRes, blogRes] = await Promise.all([
          getCategories(),
          getTags(),
          getAllBlogsAdmin(),
        ]);
        setCategories(catRes.data.data);
        setTags(tagRes.data.data);

        const blog = blogRes.data.data.find((b) => b._id === id);
        if (!blog) {
          toast.error('Blog not found');
          navigate('/admin/blogs');
          return;
        }

        setForm({
          title: blog.title,
          excerpt: blog.excerpt || '',
          content: blog.content,
          coverImage: blog.coverImage || '',
          category: blog.category?._id || '',
          tags: blog.tags?.map((t) => (typeof t === 'string' ? t : t._id)) || [],
          status: blog.status,
        });
      } catch {
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, navigate]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fd = new FormData();
    fd.append('image', file);

    try {
      const { data } = await uploadImage(fd);
      setForm((prev) => ({ ...prev, coverImage: data.data.url }));
      toast.success('Image uploaded');
    } catch {
      toast.error('Upload failed');
    }
  };

  const handleTagToggle = (tagId) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tagId)
        ? prev.tags.filter((t) => t !== tagId)
        : [...prev.tags, tagId],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content || !form.category) {
      toast.error('Title, content, and category are required');
      return;
    }
    setSubmitting(true);
    try {
      await updateBlog(id, form);
      toast.success('Blog updated');
      navigate('/admin/blogs');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update blog');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-dark-500">Loading...</div>;
  }

  return (
    <div>
      <h2 className="sketch-heading text-3xl text-dark-100 mb-6">Edit Blog</h2>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Title</label>
            <input
              type="text"
              required
              className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Category</label>
            <select
              required
              className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1">Excerpt</label>
          <textarea
            rows={2}
            className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1">Content</label>
          <RichTextEditor
            value={form.content}
            onChange={(content) => setForm({ ...form, content })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1">Cover Image</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          {form.coverImage && (
            <img
              src={`${import.meta.env.VITE_UPLOAD_URL || ''}${form.coverImage}`}
              alt="Cover"
              className="mt-2 h-32 object-cover rounded"
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1">Tags</label>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag._id}
                type="button"
                onClick={() => handleTagToggle(tag._id)}
                className={`px-3 py-1 rounded text-sm border transition-colors ${
                  form.tags.includes(tag._id)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-dark-800 text-dark-300 border-dark-700 hover:border-blue-500'
                }`}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Status</label>
            <select
              className="bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
          <div className="flex-1" />
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50 transition-colors"
          >
            {submitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
