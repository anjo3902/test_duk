import React, { useState } from 'react';

interface Thread {
  id: number;
  title: string;
  content: string;
  anonymous?: boolean;
}

const ThreadList: React.FC = () => {
  const [threads, setThreads] = useState<Thread[]>([
    { id: 1, title: 'Welcome to WhatTheDUK!', content: 'Start your first discussion here.' }
  ]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [anonymous, setAnonymous] = useState(false);

  const handleAddThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setThreads([
      { id: Date.now(), title, content, anonymous },
      ...threads
    ]);
    setTitle('');
    setContent('');
    setAnonymous(false);
  };

  const handleDeleteThread = (id: number) => {
    setThreads(threads.filter(thread => thread.id !== id));
  };

  return (
    <div className="thread-list">
      <h2>Discussion Threads</h2>
      <form onSubmit={handleAddThread} style={{marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
        <input
          type="text"
          placeholder="Thread title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="input"
          style={{borderRadius: '6px 0 0 6px', width: '30%'}}
        />
        <input
          type="text"
          placeholder="Message..."
          value={content}
          onChange={e => setContent(e.target.value)}
          className="input"
          style={{width: '40%'}}
        />
        <label style={{color: '#1de9b6', fontWeight: 'bold', display: 'flex', alignItems: 'center'}}>
          <input
            type="checkbox"
            checked={anonymous}
            onChange={e => setAnonymous(e.target.checked)}
            style={{marginRight: '0.3rem'}}
          />
          Post as Anonymous
        </label>
        <button type="submit" className="button" style={{width: 90, marginLeft: 4}}>Post</button>
      </form>
      {threads.length === 0 ? (
        <p>No threads available. Start a discussion!</p>
      ) : (
        <ul>
          {threads.map((thread) => (
            <li key={thread.id} style={{
              marginBottom: '1rem',
              background: 'rgba(23, 32, 42, 0.98)',
              borderRadius: '10px',
              padding: '1.2rem',
              position: 'relative',
              boxShadow: '0 2px 8px rgba(41,121,255,0.08)'
            }}>
              <h3 style={{color: '#2979ff', fontWeight: 700}}>{thread.title}</h3>
              <p style={{color: '#eaf6fb'}}>{thread.content}</p>
              {thread.anonymous && <span style={{color: '#b0b3b8', fontSize: '0.9em'}}>Posted anonymously</span>}
              <button
                onClick={() => handleDeleteThread(thread.id)}
                style={{
                  position: 'absolute',
                  top: '1.2rem',
                  right: '1.2rem',
                  background: 'transparent',
                  color: '#2979ff',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'color 0.2s'
                }}
                onMouseOver={e => (e.currentTarget.style.color = '#1de9b6')}
                onMouseOut={e => (e.currentTarget.style.color = '#2979ff')}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ThreadList;