import React, { useState, useEffect } from 'react';
import { INITIAL_BOOKS } from './data';
import { useParam } from './hooks/useParam';
import BookList     from './components/BookList';
import AddBookForm  from './components/AddBookForm';
import StatsPanel   from './components/StatsPanel';
import MembersPanel from './components/MembersPanel';

const TABS = [
  { id: 'library', label: 'Library'  },
  { id: 'add',     label: 'Add Book' },
  { id: 'stats',   label: 'Stats'    },
  { id: 'members', label: 'Members'  },
];

export default function App() {
  const [books, setBooks]       = useState(INITIAL_BOOKS);
  const [activeTab, navigateTo] = useParam('library');

  useEffect(() => {
    document.title = `📚 Book Club · ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`;
  }, [activeTab]);

  const handleAdd    = (book) => setBooks((prev) => [book, ...prev]);
  const handleDelete = (id)   => setBooks((prev) => prev.filter((b) => b.id !== id));

  return (
    <div className="app">

      <header className="app-header">
        <h1>Book <span>Club</span></h1>
        <span className="member-badge">{books.length} books tracked</span>
      </header>

      <nav className="nav">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            className={activeTab === id ? 'active' : ''}
            onClick={() => navigateTo(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      {activeTab === 'library' && <BookList    books={books} onDelete={handleDelete} />}
      {activeTab === 'add'     && <AddBookForm onAdd={handleAdd} />}
      {activeTab === 'stats'   && <StatsPanel  books={books} />}
      {activeTab === 'members' && <MembersPanel />}

    </div>
  );
}