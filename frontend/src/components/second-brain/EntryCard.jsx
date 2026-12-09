import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import './second-brain.css';

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function EntryCard({ entry, category, connections, onOpen }) {
  const isConcept = category === 'concepts';

  return (
    <article
      className={`second-brain-entry-card${isConcept ? ' concept' : ''}`}
    >
      <div className="second-brain-entry-title-row">
        <h3>
          {entry.title}
          {category === 'read' && entry.status && (
            <span className={`second-brain-badge ${entry.status}`}>
              {entry.status.replace('-', ' ')}
            </span>
          )}
        </h3>
        {entry.link && (
          <FontAwesomeIcon
            className="second-brain-entry-arrow"
            icon={faArrowRight}
          />
        )}
      </div>
      <div className="second-brain-entry-meta">
        {isConcept && entry.topic ? entry.topic : formatDate(entry.date)}
        {category === 'read' && entry.author && ` · ${entry.author}`}
        {category === 'watch' && entry.platform && (
          <>
            {' · '}
            <span className="second-brain-platform">{entry.platform}</span>
          </>
        )}
      </div>
      {isConcept && entry.explanation && (
        <p className="second-brain-entry-notes">{entry.explanation}</p>
      )}
      {isConcept && entry.practice && (
        <p className="second-brain-concept-tip">
          <span className="second-brain-concept-tip-label">in practice. </span>
          {entry.practice}
        </p>
      )}
      {entry.notes && !isConcept && (
        <p className="second-brain-entry-notes">{entry.notes}</p>
      )}
      {entry.link && (
        <a
          className="second-brain-entry-link"
          href={entry.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          view link
          <FontAwesomeIcon className="rotatedarrow" icon={faArrowRight} />
        </a>
      )}
      {connections && connections.length > 0 && (
        <div className="second-brain-reach second-brain-linked-notes">
          <span className="second-brain-reach-label">linked notes</span>
          <div className="second-brain-reach-links">
            {connections.map((item) => (
              <button
                key={item.id}
                type="button"
                className="second-brain-reach-link"
                onClick={() => onOpen(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
      )}
      {entry.tags && entry.tags.length > 0 && (
        <div className="second-brain-entry-tags">
          {entry.tags.map((tag) => (
            <span key={tag} className="second-brain-tag">
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default EntryCard;
