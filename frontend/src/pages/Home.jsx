import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PlusCircle, Loader2, Trash2 } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/notes`);
      setNotes(res.data);
    } catch (err) {
      setError('Could not fetch notes. Is the backend running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;

    try {
      const res = await axios.post(`${API_URL}/notes`, { title, content });
      setNotes([res.data, ...notes]);
      setTitle('');
      setContent('');
      setError('');
    } catch (err) {
      setError('Failed to create note.');
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Ghi chú của tôi</h1>

      <div className="card">
        <h2 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle size={20} /> Tạo ghi chú mới
        </h2>
        {error && <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Content"
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary">
            <PlusCircle size={18} /> Thêm ghi chú
          </button>
        </form>
      </div>

      <hr style={{ border: 'none', height: '1px', background: '#334155', margin: '3rem 0' }} />

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
          <Loader2 className="animate-spin" size={40} color="#6366f1" />
        </div>
      ) : (
        <div className="note-grid">
          {notes.length > 0 ? (
            notes.map((note) => (
              <div key={note._id} className="card">
                <div className="note-title">{note.title}</div>
                <div className="note-content">{note.content}</div>
                <div className="note-date">
                  {new Date(note.createdAt).toLocaleDateString()} at {new Date(note.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))
          ) : (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)' }}>No notes yet. Create your first one!</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
