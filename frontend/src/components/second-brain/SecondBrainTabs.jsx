import React, { useState } from 'react';
import EntryList from './EntryList';
import TopicWeb from './TopicWeb';
import readEntries from '../../data/second-brain/read.json';
import conceptEntries from '../../data/second-brain/concepts.json';
import watchEntries from '../../data/second-brain/watch.json';
import './second-brain.css';

const TABS = [
  { key: 'read', label: 'Read', entries: readEntries },
  {
    key: 'concepts',
    label: 'Concepts',
    entries: conceptEntries,
    blurb:
      'a map of concepts. read a category from the top, or open any note.',
  },
  { key: 'watch', label: 'Watch', entries: watchEntries },
];

function SecondBrainTabs() {
  const [activeKey, setActiveKey] = useState('read');
  const activeTab = TABS.find((tab) => tab.key === activeKey);

  return (
    <div>
      <div className="second-brain-tabs-nav" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={tab.key === activeKey}
            className={tab.key === activeKey ? 'active' : undefined}
            onClick={() => setActiveKey(tab.key)}
          >
            {tab.label.toLowerCase()}.
          </button>
        ))}
      </div>
      <div className="second-brain-tabs-content" role="tabpanel">
        {activeTab && (
          <div key={activeTab.key}>
            {activeTab.blurb && (
              <p className="second-brain-tab-blurb">{activeTab.blurb}</p>
            )}
            {activeTab.key === 'concepts' ? (
              <TopicWeb entries={activeTab.entries} />
            ) : (
              <EntryList entries={activeTab.entries} category={activeTab.key} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SecondBrainTabs;
