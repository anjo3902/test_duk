import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import CommunityPostBox from '../components/Communities/CommunityPostBox';
import CommunityPosts from '../components/Communities/CommunityPosts';


// Community data: load from localStorage if available, else use defaults
const DEFAULT_COMMUNITIES = [
  { id: 1, name: 'Film Lovers', description: 'A community for film enthusiasts.' },
  { id: 2, name: 'Tech Talk', description: 'Discuss the latest in technology.' },
  { id: 3, name: 'Book Club', description: 'For those who love to read and discuss books.' }
];

const getAllCommunities = () => {
  try {
    const stored = JSON.parse(localStorage.getItem('allCommunities') || 'null');
    if (Array.isArray(stored)) {
      // Ensure all IDs are numbers
      return stored.map((c: any) => ({ ...c, id: Number(c.id) }));
    }
    // If not in storage, initialize
    localStorage.setItem('allCommunities', JSON.stringify(DEFAULT_COMMUNITIES));
    return DEFAULT_COMMUNITIES;
  } catch {
    localStorage.setItem('allCommunities', JSON.stringify(DEFAULT_COMMUNITIES));
    return DEFAULT_COMMUNITIES;
  }
};

const getJoinedCommunities = (): number[] => {
  try {
    return JSON.parse(localStorage.getItem('joinedCommunities') || '[]');
  } catch {
    return [];
  }
};


// Shared posts storage
const getAllCommunityPosts = () => {
  try {
    return JSON.parse(localStorage.getItem('communityPosts') || '{}');
  } catch {
    return {};
  }
};
const setAllCommunityPosts = (postsObj: any) => {
  localStorage.setItem('communityPosts', JSON.stringify(postsObj));
};

const Community: React.FC = () => {
  const { communityId } = useParams<{ communityId: string }>();
  const idNum = Number(communityId);
  const community = getAllCommunities().find(c => Number(c.id) === idNum);

  const [posts, setPosts] = useState<{ id: number; content: string; media?: any[]; anonymous?: boolean; userId?: string }[]>(() => {
    const all = getAllCommunityPosts();
    return all[idNum] || [];
  });
  const [joined, setJoined] = useState(getJoinedCommunities().includes(idNum));

  // Always sync joined state with localStorage when communityId changes
  useEffect(() => {
    setJoined(getJoinedCommunities().includes(idNum));
    const all = getAllCommunityPosts();
    setPosts(all[idNum] || []);
  }, [communityId]);

  if (!community) {
    return <div className="community-page"><h2>Community not found.</h2></div>;
  }

  const handlePost = (content: string, media: any[], anonymous: boolean, userId: string) => {
    const newPost = { id: Date.now(), content, media, communityId: idNum, communityName: community.name, anonymous, userId };
    const all = getAllCommunityPosts();
    const updated = [newPost, ...(all[idNum] || [])];
    all[idNum] = updated;
    setAllCommunityPosts(all);
    setPosts(updated);
  };

  const handleJoin = () => {
    const joinedArr = getJoinedCommunities();
    if (!joinedArr.includes(idNum)) {
      const updated = [...joinedArr, idNum];
      localStorage.setItem('joinedCommunities', JSON.stringify(updated));
      setJoined(true);
    }
  };
  const handleLeave = () => {
    const joinedArr = getJoinedCommunities();
    if (joinedArr.includes(idNum)) {
      const updated = joinedArr.filter(cid => cid !== idNum);
      localStorage.setItem('joinedCommunities', JSON.stringify(updated));
      setJoined(false);
    }
  };

  return (
    <div className="community-page" style={{ maxWidth: 700, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ color: '#2979ff', fontWeight: 700 }}>{community.name}</h1>
      <p style={{ color: '#b0b3b8', marginBottom: 16 }}>{community.description}</p>
      {joined ? (
        <button onClick={handleLeave} style={{ marginBottom: 24, background: 'linear-gradient(90deg, #1de9b6 0%, #2979ff 100%)', color: '#0a192f', border: 'none', borderRadius: 6, padding: '0.5rem 1.2rem', fontWeight: 600, cursor: 'pointer' }}>Leave</button>
      ) : (
        <button onClick={handleJoin} style={{ marginBottom: 24, background: 'linear-gradient(90deg, #2979ff 0%, #1de9b6 100%)', color: '#fff', border: 'none', borderRadius: 6, padding: '0.5rem 1.2rem', fontWeight: 600, cursor: 'pointer' }}>Join</button>
      )}
      {joined && <CommunityPostBox onPost={handlePost} />}
      {joined && <CommunityPosts posts={posts} />}
      {!joined && <div style={{ color: '#b0b3b8', marginTop: 32 }}>Join this community to view and create posts.</div>}
    </div>
  );
};

export default Community;