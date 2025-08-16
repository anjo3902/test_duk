
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter } from 'bad-words';

import './CommunityList.css';

interface Community {
  id: number;
  name: string;
  description: string;
  joined?: boolean;
}


const getJoinedCommunities = (): number[] => {
  try {
    return JSON.parse(localStorage.getItem('joinedCommunities') || '[]');
  } catch {
    return [];
  }
};

const setJoinedCommunities = (ids: number[]) => {
  localStorage.setItem('joinedCommunities', JSON.stringify(ids));
};

const DEFAULT_COMMUNITIES: Community[] = [
  { id: 1, name: 'Film Lovers', description: 'A community for film enthusiasts.' },
  { id: 2, name: 'Tech Talk', description: 'Discuss the latest in technology.' },
  { id: 3, name: 'Book Club', description: 'For those who love to read and discuss books.' }
];

const getAllCommunities = (): Community[] => {
  try {
    const stored = JSON.parse(localStorage.getItem('allCommunities') || 'null');
    if (Array.isArray(stored)) {
      return stored.map((c: any) => ({ ...c, id: Number(c.id) }));
    }
    localStorage.setItem('allCommunities', JSON.stringify(DEFAULT_COMMUNITIES));
    return DEFAULT_COMMUNITIES;
  } catch {
    localStorage.setItem('allCommunities', JSON.stringify(DEFAULT_COMMUNITIES));
    return DEFAULT_COMMUNITIES;
  }
};

const CommunityList: React.FC = () => {
  const navigate = useNavigate();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  // Always load communities from localStorage
  const reloadCommunities = () => {
    const all = getAllCommunities();
    const joined = getJoinedCommunities();
    setCommunities(all.map(c => ({ ...c, joined: joined.includes(Number(c.id)) })));
  };

  useEffect(() => {
    reloadCommunities();
  }, []);

  const handleJoin = (id: number) => {
    const joined = getJoinedCommunities();
    let updated: number[];
    let justJoined = false;
    if (joined.includes(id)) {
      updated = joined.filter(cid => cid !== id);
    } else {
      updated = [...joined, id];
      justJoined = true;
    }
    setJoinedCommunities(updated);
    reloadCommunities();
    if (justJoined) {
      navigate(`/community/${id}`);
    }
  };

  const handleAddCommunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;
    // Use bad-words library for profanity filtering
    const filter = new Filter();
    const cleanName = filter.clean(name);
    const cleanDescription = filter.clean(description);
    const newCommunity = { id: Date.now(), name: cleanName, description: cleanDescription };
    // Add to joinedCommunities immediately
    const joined = getJoinedCommunities();
    const updatedJoined = [...joined, newCommunity.id];
    setJoinedCommunities(updatedJoined);
    // Save to localStorage for global access (for Community.tsx)
    let allCommunities = [];
    try {
      allCommunities = JSON.parse(localStorage.getItem('allCommunities') || '[]');
    } catch { allCommunities = []; }
    allCommunities.push({ ...newCommunity, id: Number(newCommunity.id) });
    localStorage.setItem('allCommunities', JSON.stringify(allCommunities));
    setName('');
    setDescription('');
    reloadCommunities();
    // Navigate to the new community page
    navigate(`/community/${newCommunity.id}`);
  };

  return (
    <div className="community-list">
      <h2>Communities</h2>
      <form onSubmit={handleAddCommunity}>
        <input
          type="text"
          placeholder="Community name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <button type="submit" className="search-button">Create</button>
      </form>
      <ul>
        {communities.map((community: Community) => (
          <li key={community.id}>
            <div>
              <h3>{new Filter().clean(community.name)}</h3>
              <p>{new Filter().clean(community.description)}</p>
            </div>
            {community.joined ? (
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => navigate(`/community/${community.id}`)}
                  className="button"
                  style={{
                    background: 'linear-gradient(90deg, #2979ff 0%, #1de9b6 100%)',
                    color: '#fff'
                  }}
                >
                  Go to Community
                </button>
                <button
                  onClick={() => handleJoin(community.id)}
                  className="button"
                  style={{
                    background: 'linear-gradient(90deg, #1de9b6 0%, #2979ff 100%)',
                    color: '#0a192f'
                  }}
                >
                  Leave
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleJoin(community.id)}
                className="button"
                style={{
                  background: 'linear-gradient(90deg, #2979ff 0%, #1de9b6 100%)',
                  color: '#fff'
                }}
              >
                Join
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommunityList;