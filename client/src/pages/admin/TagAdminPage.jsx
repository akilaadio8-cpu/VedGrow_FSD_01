import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getTags, createTag, updateTag, deleteTag } from '../../api/tagApi';

export default function TagAdminPage() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState('');

  const fetchTags = async () => {
    try {
      const { data } = await getTags();
      setTags(data.data);
    } catch {
      toast.error('Failed to load tags');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setName('');
    setShowModal(true);
  };

  const openEdit = (tag) => {
    setEditing(tag);
    setName(tag.name);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateTag(editing._id, { name });
        toast.success('Tag updated');
      } else {
        await createTag({ name });
        toast.success('Tag created');
      }
      setShowModal(false);
      fetchTags();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this tag?')) return;
    try {
      await deleteTag(id);
      toast.success('Tag deleted');
      fetchTags();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    }
  };

  if (loading) {
    return <div className="text-dark-500">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="sketch-heading text-3xl text-dark-100">Tags</h2>
        <button
          onClick={openCreate}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
        >
          Add Tag
        </button>
      </div>

      <div className="bg-dark-900 border border-dark-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-dark-800">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium text-dark-400">Name</th>
              <th className="text-left px-4 py-3 text-sm font-medium text-dark-400">Slug</th>
              <th className="text-right px-4 py-3 text-sm font-medium text-dark-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700">
            {tags.map((tag) => (
              <tr key={tag._id} className="hover:bg-dark-800/50">
                <td className="px-4 py-3 text-sm font-medium text-dark-100">{tag.name}</td>
                <td className="px-4 py-3 text-sm text-dark-500">{tag.slug}</td>
                <td className="px-4 py-3 text-sm text-right space-x-2">
                  <button
                    onClick={() => openEdit(tag)}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(tag._id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {tags.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-dark-500">
                  No tags yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-dark-900 border border-dark-700 rounded-xl w-full max-w-md p-6">
            <h3 className="sketch-heading text-xl text-dark-100 mb-4">
              {editing ? 'Edit Tag' : 'Add Tag'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-1">Name</label>
                <input
                  type="text"
                  required
                  className="w-full bg-dark-800 border border-dark-700 rounded-lg px-3 py-2 text-dark-200 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-dark-300 hover:bg-dark-800 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
                >
                  {editing ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
