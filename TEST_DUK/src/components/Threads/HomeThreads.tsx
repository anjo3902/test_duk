
import { useEffect, useState } from 'react';
import { Filter } from 'bad-words';
import { useNavigate } from 'react-router-dom';

interface Post {
  id: number;
  content: string;
  media?: any[];
  communityId?: number;
  communityName?: string;
}

const getAllCommunityPosts = () => {
  try {
    return JSON.parse(localStorage.getItem('communityPosts') || '{}');
  } catch {
    return {};
  }
};

const getJoinedCommunities = (): number[] => {
  try {
    return JSON.parse(localStorage.getItem('joinedCommunities') || '[]');
  } catch {
    return [];
  }
};

interface Comment {
  id: number;
  postId: number;
  text: string;
  userId?: string;
  anonymous?: boolean;
}

const HomeThreads: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const navigate = useNavigate();
  const [likes, setLikes] = useState<{ [postId: number]: number }>({});
  const [comments, setComments] = useState<{ [postId: number]: Comment[] }>({});
  const [commentText, setCommentText] = useState<{ [postId: number]: string }>({});
  const [anonymousComment, setAnonymousComment] = useState<{ [postId: number]: boolean }>({});

  useEffect(() => {
    const all = getAllCommunityPosts();
    const joined = getJoinedCommunities();
    // Only show posts from joined communities
    const allPosts = (Object.values(all).flat() as Post[])
      .filter(post => post.communityId && joined.includes(post.communityId))
      .sort((a, b) => b.id - a.id);
    setPosts(allPosts);
    // Load likes and comments from localStorage
    const likesObj = JSON.parse(localStorage.getItem('postLikes') || '{}');
    setLikes(likesObj);
    const commentsObj = JSON.parse(localStorage.getItem('postComments') || '{}');
    setComments(commentsObj);
  }, []);

  const handleLike = (postId: number) => {
    const newLikes = { ...likes, [postId]: (likes[postId] || 0) + 1 };
    setLikes(newLikes);
    localStorage.setItem('postLikes', JSON.stringify(newLikes));
  };

  const handleShare = (postId: number) => {
    const url = window.location.origin + `/thread/${postId}`;
    if (navigator.share) {
      navigator.share({ url, title: 'Check out this post!', text: 'See this post on WhatTheDUK' });
    } else {
      navigator.clipboard.writeText(url);
      alert('Post link copied!');
    }
  };

  // Simulate user id for demo
  const getUserId = () => {
    let id = localStorage.getItem('userId');
    if (!id) {
      id = 'user_' + Math.floor(Math.random() * 1000000);
      localStorage.setItem('userId', id);
    }
    return id;
  };

  const handleComment = (postId: number) => {
    const text = commentText[postId]?.trim();
    if (!text) return;
    const isAnon = anonymousComment[postId];
    // Use bad-words library for profanity filtering
    const filter = new Filter();
    const cleanText = filter.clean(text);
    const newComment: Comment = {
      id: Date.now(),
      postId,
      text: cleanText,
      userId: isAnon ? 'Anonymous' : getUserId(),
      anonymous: isAnon
    };
    const newComments = {
      ...comments,
      [postId]: [...(comments[postId] || []), newComment]
    };
    setComments(newComments);
    setCommentText({ ...commentText, [postId]: '' });
    setAnonymousComment({ ...anonymousComment, [postId]: false });
    localStorage.setItem('postComments', JSON.stringify(newComments));
  };

  const handleStartThread = (postId: number) => {
    navigate(`/thread/${postId}`);
  };

  return (
    <div style={{ marginTop: 16 }}>
      <h2 style={{ color: '#1de9b6', fontWeight: 600, marginBottom: 24 }}>Your Home Feed</h2>
      {posts.length === 0 && <div style={{ color: '#b0b3b8' }}>No posts yet. Join a community and post something!</div>}
      {posts.map(post => (
        <div key={post.id} id={`post-${post.id}`} className="card" style={{ marginBottom: 28, padding: 20, background: 'rgba(23,32,42,0.98)', borderRadius: 12, boxShadow: '0 2px 8px #0003' }}>
          <div style={{ marginBottom: 8, color: '#2979ff', fontWeight: 700, fontSize: 18 }}>{post.communityName || 'Community'}</div>
          <div style={{ color: '#eaf6fb', fontSize: '1.13rem', marginBottom: 12, whiteSpace: 'pre-line' }}>{new Filter().clean(post.content)}</div>
          {post.media && post.media.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 6 }}>
              {post.media.map((m, idx) => (
                <div key={idx} style={{ borderRadius: 8, overflow: 'hidden', background: '#181c24', boxShadow: '0 1px 4px #0003', padding: 6 }}>
                  {m.type === 'image' && <img src={m.url} alt="media" style={{ maxWidth: 180, maxHeight: 120, borderRadius: 6 }} />}
                  {m.type === 'video' && <video src={m.url} controls style={{ maxWidth: 220, maxHeight: 120, borderRadius: 6 }} />}
                  {m.type === 'audio' && <audio src={m.url} controls style={{ width: 180 }} />}
                </div>
              ))}
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 16, marginBottom: 8 }}>
            <button className="button" style={{ minWidth: 60, padding: '6px 0', fontSize: 15 }} onClick={() => handleLike(post.id)}>
              👍 {likes[post.id] || 0}
            </button>
            <button className="button" style={{ minWidth: 60, padding: '6px 0', fontSize: 15 }} onClick={() => handleShare(post.id)}>
              Share
            </button>
            <button className="button" style={{ minWidth: 90, padding: '6px 0', fontSize: 15, background: 'linear-gradient(90deg,#1de9b6,#2979ff)' }} onClick={() => handleStartThread(post.id)}>
              Start Thread
            </button>
          </div>
          <div style={{ marginTop: 10 }}>
            <div style={{ color: '#2979ff', fontWeight: 500, marginBottom: 6 }}>Comments</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {(comments[post.id] || []).map(c => (
                <li key={c.id} style={{ color: '#eaf6fb', marginBottom: 4 }}>
                  <span style={{ color: '#1de9b6', fontWeight: 600 }}>
                    {c.anonymous ? 'Anonymous' : c.userId || 'User'}
                  </span>
                  {': '}{c.text}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
              <input
                className="input"
                style={{ flex: 1, borderRadius: 6, border: '1px solid #2979ff', background: '#23272f', color: '#eaf6fb', padding: '0.5rem 1rem' }}
                placeholder="Add a comment..."
                value={commentText[post.id] || ''}
                onChange={e => setCommentText({ ...commentText, [post.id]: e.target.value })}
                onKeyDown={e => { if (e.key === 'Enter') handleComment(post.id); }}
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#b0b3b8', fontWeight: 500, fontSize: 14 }}>
                <input type="checkbox" checked={!!anonymousComment[post.id]} onChange={e => setAnonymousComment({ ...anonymousComment, [post.id]: e.target.checked })} style={{ accentColor: '#2979ff', width: 16, height: 16 }} />
                Anonymous
              </label>
              <button className="button" style={{ width: 80 }} onClick={() => handleComment(post.id)}>
                Comment
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomeThreads;
