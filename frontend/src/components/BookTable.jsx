// frontend/src/components/BookTable.jsx
import React from 'react';

export default function BookTable({ books, onEdit, onDelete }) {
  if (!books || !books.length) return <div className="empty card">No books yet. Add one using the form above.</div>;

  return (
    <div className="table-wrapper">
      <table className="card" style={{ border: 'none' }}>
        <thead>
          <tr>
            <th style={{ width: '28%' }}>Title</th>
            <th style={{ width: '18%' }}>Author</th>
            <th>Description</th>
            <th style={{ width: '12%' }}>Status</th>
            <th style={{ width: '14%' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>
                <div><strong>{b.title}</strong></div>
                <div className="small">Added: {new Date(b.createdAt).toLocaleString()}</div>
              </td>
              <td>{b.author}</td>
              <td>{b.description || <span className="small">—</span>}</td>
              <td><span className="badge">{b.status}</span></td>
              <td>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="ghost" onClick={() => onEdit(b)}>Edit</button>
                  <button
                    className="ghost"
                    onClick={() => {
                      if (confirm('Delete this book?')) onDelete(b._id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
