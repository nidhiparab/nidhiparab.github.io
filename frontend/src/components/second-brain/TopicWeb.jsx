import React, { useEffect, useMemo, useRef, useState } from 'react';
import EntryCard from './EntryCard';
import './second-brain.css';

const CATEGORY_ORDER = [
  'data',
  'databases',
  'systems',
  'aws',
  'apis',
  'auth',
  'ai',
  'devops',
  'distributed systems',
];

const CATEGORY_LABELS = {
  data: 'Data',
  databases: 'Databases',
  systems: 'Systems',
  aws: 'AWS',
  apis: 'APIs',
  auth: 'Auth',
  ai: 'AI',
  devops: 'DevOps',
  'distributed systems': 'Distributed systems',
};

function byIdMap(entries) {
  return Object.fromEntries(entries.map((entry) => [entry.id, entry]));
}

function directLinks(entry, byId) {
  return (entry.related || []).map((id) => byId[id]).filter(Boolean);
}

function excerpt(entry) {
  if (entry.summary) return entry.summary;
  const text = entry.explanation || '';
  const match = text.match(/^.*?[.!?](\s|$)/);
  return match ? match[0].trim() : text;
}

function categoryLabel(topic) {
  if (!topic) return 'Notes';
  return CATEGORY_LABELS[topic] || topic;
}

function groupEntries(entries) {
  const groups = new Map();

  entries.forEach((entry) => {
    const key = entry.topic || 'notes';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(entry);
  });

  return [...groups.entries()].sort(([a], [b]) => {
    const aIndex = CATEGORY_ORDER.indexOf(a);
    const bIndex = CATEGORY_ORDER.indexOf(b);
    const aRank = aIndex === -1 ? CATEGORY_ORDER.length : aIndex;
    const bRank = bIndex === -1 ? CATEGORY_ORDER.length : bIndex;
    if (aRank !== bRank) return aRank - bRank;
    return a.localeCompare(b);
  });
}

function TopicWeb({ entries }) {
  const byId = useMemo(() => byIdMap(entries), [entries]);
  const groups = useMemo(() => groupEntries(entries), [entries]);
  const [activeId, setActiveId] = useState(null);
  const webRef = useRef(null);
  const focus = activeId ? byId[activeId] : null;

  useEffect(() => {
    if (!activeId || !webRef.current) return;

    const navOffset = 100;
    const top =
      webRef.current.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
  }, [activeId]);

  if (entries.length === 0) {
    return (
      <p className="second-brain-empty">
        No topics yet. Add some in src/data/second-brain/concepts.json
      </p>
    );
  }

  if (!focus) {
    return (
      <div ref={webRef} className="second-brain-topic-web second-brain-moc">
        {groups.map(([topic, items]) => (
          <section key={topic} className="second-brain-moc-section">
            <h2 className="second-brain-moc-category">{categoryLabel(topic)}</h2>
            {items.map((entry) => (
              <article key={entry.id} className="second-brain-moc-item">
                <button
                  type="button"
                  className="second-brain-moc-title"
                  onClick={() => setActiveId(entry.id)}
                >
                  {entry.title}
                </button>
                {excerpt(entry) && (
                  <p className="second-brain-moc-excerpt">{excerpt(entry)}</p>
                )}
              </article>
            ))}
          </section>
        ))}
      </div>
    );
  }

  return (
    <div ref={webRef} className="second-brain-topic-web second-brain-note">
      <button
        type="button"
        className="second-brain-note-back"
        onClick={() => setActiveId(null)}
      >
        all concepts
      </button>
      <p className="second-brain-note-category">{categoryLabel(focus.topic)}</p>
      <EntryCard
        entry={focus}
        category="concepts"
        connections={directLinks(focus, byId)}
        onOpen={setActiveId}
      />
    </div>
  );
}

export default TopicWeb;
