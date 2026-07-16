import React, { useState } from 'react';
import StarRating from './StarRating';

const GENRES = [
  'Fiction', 'Non-Fiction', 'Mystery', 'Fantasy',
  'Sci-Fi', 'Memoir', 'History', 'Romance', 'Poetry',
];

const EMPTY_FORM = {
  title: '', author: '', genre: 'Fiction', status: 'want', rating: 0, notes: '',
};

export default function AddBookForm({ onAdd }) {
  const [form, setForm]           = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]         = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) {
      setError('Title and author are required.');
      return;
    }
    onAdd({ ...form, id: Date.now() });
    setForm(EMPTY_FORM);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="form-section">
      <h2>Add a New Book</h2>

      <form onSubmit={handleSubmit} noValidate>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">Book Title *</label>
            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Beloved"
            />
          </div>
          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              id="author"
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="e.g. Toni Morrison"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="genre">Genre</label>
            <select id="genre" name="genre" value={form.genre} onChange={handleChange}>
              {GENRES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="status">Reading Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              <option value="want">Want to Read</option>
              <option value="reading">Currently Reading</option>
              <option value="read">Finished</option>
            </select>
          </div>
        </div>

        {form.status === 'read' && (
          <div className="form-group">
            <label>Your Rating</label>
            <StarRating
              value={form.rating}
              onChange={(r) => setForm((prev) => ({ ...prev, rating: r }))}
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="notes">Notes / Thoughts</label>
          <textarea
            id="notes"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="What did you think? Any favourite passages?"
          />
        </div>

        {error && (
          <p style={{ color: 'var(--rust)', fontSize: 13, marginBottom: 8 }}>
            ⚠ {error}
          </p>
        )}

        <button type="submit" className="submit-btn">
          Add Book →
        </button>

        {submitted && (
          <div className="success-toast">✓ Book added to your list!</div>
        )}

      </form>
    </div>
  );
}