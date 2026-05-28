// frontend/src/components/BookForm.jsx
import React, { useEffect, useState } from 'react';

const defaultValues = { title: '', author: '', description: '', status: 'available' };

export default function BookForm({ initial, onSubmit, submitLabel = 'Save', onCancel }) {
  const [values, setValues] = useState(defaultValues);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initial) {
      setValues({
        title: initial.title || '',
        author: initial.author || '',
        description: initial.description || '',
        status: initial.status || 'available'
      });
    } else {
      setValues(defaultValues);
      setError('');
    }
  }, [initial]);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!values.title.trim() || !values.author.trim()) {
      setError('Title and Author are required.');
      return;
    }
    try {
      await onSubmit({
        title: values.title.trim(),
        author: values.author.trim(),
        description: values.description.trim(),
        status: values.status
      });
      if (!initial) setValues(defaultValues);
    } catch (err) {
      setError(err?.message || 'Failed to submit');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div>
          <label>Title</label>
          <input name="title" value={values.title} onChange={handleChange} placeholder="Eg. Clean Code" />
        </div>
        <div>
          <label>Author</label>
          <input name="author" value={values.author} onChange={handleChange} placeholder="Eg. Robert C. Martin" />
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <label>Description</label>
        <textarea rows={3} name="description" value={values.description} onChange={handleChange} placeholder="Short summary..." />
      </div>

      <div style={{ marginTop: 12 }}>
        <label>Status</label>
        <select name="status" value={values.status} onChange={handleChange}>
          <option value="available">Available</option>
          <option value="issued">Issued</option>
          <option value="lost">Lost</option>
        </select>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="actions">
        <button type="submit" className="primary">{submitLabel}</button>
        {onCancel && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
