import React from 'react';
import { MEMBERS } from '../data';

export default function MembersPanel() {
  return (
    <div className="card-grid">
      {MEMBERS.map(({ id, name, initials, color, bg, books }) => (
        <div key={id} className="card member-card">
          <div className="avatar" style={{ background: bg, color }}>
            {initials}
          </div>
          <div className="member-info">
            <h4>{name}</h4>
            <p>{books} books read</p>
          </div>
        </div>
      ))}
    </div>
  );
}