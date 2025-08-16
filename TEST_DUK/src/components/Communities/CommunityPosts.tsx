
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Filter } from 'bad-words';

interface MediaFile {
  file?: File;
  url: string;
  type: 'image' | 'video' | 'audio';
}

interface Comment {
  id: number;
  postId: number;
  text: string;
  parentId?: number;
  userId?: string;
  anonymous?: boolean;
}

interface CommunityPostsProps {
  posts: { id: number; content: string; media?: MediaFile[]; communityId?: number; communityName?: string; anonymous?: boolean; userId?: string }[];
}

const getPostComments = () => {
  try {
    return JSON.parse(localStorage.getItem('postComments') || '{}');
  } catch {
    return {};
  }
};

const setPostComments = (comments: any) => {
  localStorage.setItem('postComments', JSON.stringify(comments));
};

const CommunityPosts: React.FC<CommunityPostsProps> = ({ posts }) => {
  const navigate = useNavigate();
  const [likes, setLikes] = useState<{ [postId: number]: number }>({});
  const [comments, setComments] = useState<{ [postId: number]: Comment[] }>({});
  const [commentText, setCommentText] = useState<{ [postId: number]: string }>({});
  const [replyTo, setReplyTo] = useState<{ [postId: number]: number | null }>({});
  const [anonymousComment, setAnonymousComment] = useState<{ [postId: number]: boolean }>({});

  useEffect(() => {
    const likesObj = JSON.parse(localStorage.getItem('postLikes') || '{}');
    setLikes(likesObj);
    const commentsObj = getPostComments();
    setComments(commentsObj);
  }, [posts]);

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
    const censoredText = filter.clean(text);
    const newComment: Comment = {
      id: Date.now(),
      postId,
      text: censoredText,
      parentId: replyTo[postId] || undefined,
      userId: isAnon ? 'Anonymous' : getUserId(),
      anonymous: isAnon
    };
    const allComments = getPostComments();
    const updated = [...(allComments[postId] || []), newComment];
    allComments[postId] = updated;
    setPostComments(allComments);
    setComments(allComments);
    setCommentText({ ...commentText, [postId]: '' });
    setReplyTo({ ...replyTo, [postId]: null });
    setAnonymousComment({ ...anonymousComment, [postId]: false });
  };

  // Recursive render for nested comments
  const renderComments = (postId: number, parentId: number | null = null, level = 0) => (
    <ul style={{ listStyle: 'none', paddingLeft: level === 0 ? 0 : 24, margin: 0 }}>
      {(comments[postId] || []).filter(c => (c.parentId ?? null) === parentId).map(c => (
        <li key={c.id} style={{ color: '#eaf6fb', marginBottom: 8, background: '#23272f', borderRadius: 6, padding: '0.7rem 1rem', marginLeft: level > 0 ? 8 : 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>
              <span style={{ color: '#1de9b6', fontWeight: 600, fontSize: 15 }}>
                {c.anonymous ? 'Anonymous' : c.userId || 'User'}
              </span>
              {': '}{c.text}
            </span>
            <button style={{ background: 'none', color: '#1de9b6', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600 }} onClick={() => setReplyTo({ ...replyTo, [postId]: c.id })}>Reply</button>
          </div>
          {renderComments(postId, c.id, level + 1)}
        </li>
      ))}
    </ul>
  );

  const handleStartThread = (postId: number) => {
    navigate(`/thread/${postId}`);
  };

  return (
    <div style={{ marginTop: 24 }}>
      <h2 style={{ color: '#2979ff', fontWeight: 600, marginBottom: 16 }}>Posts</h2>
      {posts.length === 0 && <div style={{ color: '#b0b3b8' }}>No posts yet. Be the first to post!</div>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map(post => (
          <li key={post.id} style={{ background: '#23272f', color: '#eaf6fb', borderRadius: 10, marginBottom: 16, padding: '1rem 1.2rem', boxShadow: '0 1px 4px #0004' }}>
            <div style={{ marginBottom: 8, whiteSpace: 'pre-line', fontWeight: 600 }}>
              <span style={{ color: '#1de9b6', fontWeight: 600, fontSize: 15 }}>
                {post.anonymous ? 'Anonymous' : post.userId || 'User'}
              </span>
              {': '}{new Filter().clean(post.content)}
            </div>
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
              {renderComments(post.id)}
              <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
                <input
                  className="input"
                  style={{ flex: 1, borderRadius: 6, border: '1px solid #2979ff', background: '#23272f', color: '#eaf6fb', padding: '0.5rem 1rem' }}
                  placeholder={replyTo[post.id] ? 'Reply to comment...' : 'Add a comment...'}
                  value={commentText[post.id] || ''}
                  onChange={e => setCommentText({ ...commentText, [post.id]: e.target.value })}
                  onKeyDown={e => { if (e.key === 'Enter') handleComment(post.id); }}
                />
                <label style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#b0b3b8', fontWeight: 500, fontSize: 14 }}>
                  <input type="checkbox" checked={!!anonymousComment[post.id]} onChange={e => setAnonymousComment({ ...anonymousComment, [post.id]: e.target.checked })} style={{ accentColor: '#2979ff', width: 16, height: 16 }} />
                  Anonymous
                </label>
                <button className="button" style={{ width: 80 }} onClick={() => handleComment(post.id)}>
                  {replyTo[post.id] ? 'Reply' : 'Comment'}
                </button>
                {replyTo[post.id] && (
                  <button className="button" style={{ width: 80, background: '#23272f', color: '#2979ff', border: '1px solid #2979ff' }} onClick={() => { setReplyTo({ ...replyTo, [post.id]: null }); setCommentText({ ...commentText, [post.id]: '' }); setAnonymousComment({ ...anonymousComment, [post.id]: false }); }}>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommunityPosts;
