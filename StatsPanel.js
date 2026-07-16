import React, { useState, useEffect } from 'react';

export default function StatsPanel({ books }) {
  const [topGenre, setTopGenre] = useState('—');

  useEffect(() => {
    if (books.length === 0) {
      setTopGenre('—');
      return;
    }
    const counts = books.reduce((acc, b) => {
      acc[b.genre] = (acc[b.genre] || 0) + 1;
      return acc;
    }, {});
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    setTopGenre(top ? top[0] : '—');
  }, [books]);

  const read    = books.filter((b) => b.status === 'read').length;
  const reading = books.filter((b) => b.status === 'reading').length;
  const want    = books.filter((b) => b.status === 'want').length;
  const rated   = books.filter((b) => b.rating > 0);
  const avg     = rated.length
    ? (rated.reduce((s, b) => s + b.rating, 0) / rated.length).toFixed(1)
    : '—';

  const stats = [
    { num: books.length, lbl: 'Total Books'  },
    { num: read,         lbl: 'Finished'     },
    { num: reading,      lbl: 'In Progress'  },
    { num: want,         lbl: 'Want to Read' },
    { num: avg,          lbl: 'Avg Rating'   },
    { num: topGenre,     lbl: 'Top Genre'    },
  ];

  return (
    <div className="stats-grid">
      {stats.map(({ num, lbl }) => (
        <div key={lbl} className="stat-card">
          <div className="num">{num}</div>
          <div className="lbl">{lbl}</div>
        </div>
      ))}
    </div>
  );
}