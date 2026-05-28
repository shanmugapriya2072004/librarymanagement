// frontend/src/App.jsx
import React, { useEffect, useState } from 'react';
import { apiFetch } from './api';
import BookForm from './components/BookForm';
import BookTable from './components/BookTable';

export default function App() {
  const [books, setBooks] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    try {
      const data = await apiFetch('/api/books');
      setBooks(data);
    } catch (err) {
      console.error('Load error', err);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(payload) {
    const created = await apiFetch('/api/books', { method: 'POST', body: JSON.stringify(payload) });
    setBooks(prev => [created, ...prev]);
  }

  async function handleUpdate(id, payload) {
    const updated = await apiFetch(`/api/books/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    setBooks(prev => prev.map(b => (b._id === id ? updated : b)));
    setEditing(null);
  }

  async function handleDelete(id) {
    await apiFetch(`/api/books/${id}`, { method: 'DELETE' });
    setBooks(prev => prev.filter(b => b._id !== id));
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1>📚 Library Management</h1>
          <div className="small">Manage books with Create / Update / Delete</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3 style={{ marginTop: 0 }}>{editing ? 'Edit Book' : 'Add Book'}</h3>
        <BookForm
          initial={editing}
          onSubmit={(payload) => {
            if (editing) return handleUpdate(editing._id, payload);
            return handleCreate(payload);
          }}
          submitLabel={editing ? 'Update' : 'Create'}
          onCancel={() => setEditing(null)}
        />
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <h3 style={{ marginTop: 0 }}>Books</h3>
        <BookTable books={books} onEdit={setEditing} onDelete={handleDelete} />
      </div>
    </div>
  );
}
