import React, { useState } from 'react';
import BookCard from './BookCard';

const FILTERS = [
  { value: 'all',     label: 'All Books'    },
  { value: 'reading', label: 'Reading'      },
  { value: 'read',    label: 'Finished'     },
  { value: 'want',    label: 'Want to Read' },
];

export default function BookList({ books, onDelete }) {
  const [filter, setFilter] = useState('all');

  const visible =
    filter === 'all' ? books : books.filter((b) => b.status === filter);

  return (
    <div>
      <div className="filter-bar">
        <span>Filter:</span>
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            className={`filter-btn ${filter === value ? 'active' : ''}`}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty">
          <span className="emoji">📚</span>
          <p>No books in this category yet.</p>
        </div>
      ) : (
        <div className="card-grid">
          {visible.map((book) => (
            <BookCard key={book.id} book={book} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}