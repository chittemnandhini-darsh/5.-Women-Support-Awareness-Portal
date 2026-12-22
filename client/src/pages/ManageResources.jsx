
import { useEffect, useState } from 'react';
import { useAdmin } from '../context/AdminContext';

const API = 'http://localhost:5000/api/resources';

const emptyForm = {
  title: '',
  category: "Women's Rights",
  description: '',
  contactNumber: '',
  websiteLink: ''
};

export default function ManageResources() {
  const { token } = useAdmin();
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadResources = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setResources(data);
    } catch (err) {
      setError(err.message || 'Unable to load resources');
    }
  };

  useEffect(() => {
    loadResources();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setMessage(data.message);
      setForm(emptyForm);
      setEditingId(null);
      await loadResources();
    } catch (err) {
      setError(err.message || 'Something went wrong');
    }
  };

  const editResource = (resource) => {
    setForm({
      title: resource.title || '',
      category: resource.category || "Women's Rights",
      description: resource.description || '',
      contactNumber: resource.contactNumber || '',
      websiteLink: resource.websiteLink || ''
    });
    setEditingId(resource._id);
    setMessage('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteResource = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resource?')) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setMessage(data.message);
      await loadResources();
    } catch (err) {
      setError(err.message || 'Unable to delete resource');
    }
  };

  return (
    <div className="manage-page">
      <h1>Manage Resources</h1>
      <p>Add and maintain awareness and support resources.</p>

      {message && <div className="admin-success">{message}</div>}
      {error && <div className="admin-error">{error}</div>}

      <form className="resource-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Resource' : 'Add New Resource'}</h2>

        <label>Resource Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter resource title"
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option>Women's Rights</option>
          <option>Government Schemes</option>
          <option>Helplines</option>
          <option>Support Organizations</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter description"
          required
        />

        <label>Contact Number</label>
        <input
          name="contactNumber"
          value={form.contactNumber}
          onChange={handleChange}
          placeholder="Enter contact number"
        />

        <label>Website Link</label>
        <input
          type="url"
          name="websiteLink"
          value={form.websiteLink}
          onChange={handleChange}
          placeholder="https://example.com"
        />

        <button type="submit">
          {editingId ? 'Update Resource' : 'Add Resource'}
        </button>

        {editingId && (
          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              setEditingId(null);
              setForm(emptyForm);
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h2>Existing Resources ({resources.length})</h2>

      <div className="resource-list">
        {resources.map((resource) => (
          <div className="resource-admin-card" key={resource._id}>
            <h3>{resource.title}</h3>
            <span>{resource.category}</span>
            <p>{resource.description}</p>

            <button onClick={() => editResource(resource)}>
              Edit
            </button>

            <button
              className="delete-button"
              onClick={() => deleteResource(resource._id)}
            >
              Delete
            </button>
          </div>
        ))}

        {resources.length === 0 && <p>No resources available.</p>}
      </div>
    </div>
  );
}
