import React from 'react';

export default function BookCard({ book, onDelete }) {
  const { id, title, author, genre, status, rating, notes } = book;

  const statusLabel = {
    reading: 'Currently Reading',
    read: 'Finished',
    want: 'Want to Read',
  };

  const badgeClass = {
    reading: 'badge-reading',
    read: 'badge-read',
    want: 'badge-want',
  };

  return (
    <div className={`card book-card ${status}`}>
      <button
        className="delete-btn"
        onClick={() => onDelete(id)}
        aria-label="Remove book"
      >
        ×
      </button>

      <h3>{title}</h3>
      <p className="author">by {author}</p>

      <div className="meta">
        <span className={`badge ${badgeClass[status]}`}>
          {statusLabel[status]}
        </span>
        <span style={{ fontSize: 12, color: 'var(--muted)' }}>{genre}</span>
      </div>

      {rating > 0 && (
        <p className="stars">
          {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
        </p>
      )}

      {notes && <p className="notes-text">"{notes}"</p>}
    </div>
  );
}