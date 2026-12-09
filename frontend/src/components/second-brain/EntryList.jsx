import React from 'react';
import EntryCard from './EntryCard';
import './second-brain.css';

function sortByDateDesc(entries) {
  return [...entries].sort(
    (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
  );
}

function EntryList({ entries, category }) {
  const sorted = sortByDateDesc(entries);

  if (sorted.length === 0) {
    return (
      <p className="second-brain-empty">
        No entries yet. Add some in src/data/second-brain/{category}.json
      </p>
    );
  }

  return (
    <div className="second-brain-entry-list">
      {sorted.map((entry) => (
        <EntryCard key={entry.id} entry={entry} category={category} />
      ))}
    </div>
  );
}

export default EntryList;
