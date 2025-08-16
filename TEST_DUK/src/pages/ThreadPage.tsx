import React, { useEffect, useState } from 'react';
import { Filter } from 'bad-words';
import { useParams } from 'react-router-dom';


interface Comment {
  id: number;
  postId: number;
  text: string;
  parentId?: number;
  userId?: string;
  anonymous?: boolean;
}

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

const ThreadPage: React.FC = () => {
  const { postId } = useParams<{ postId: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [anonymousComment, setAnonymousComment] = useState(false);

  useEffect(() => {
    const all = getAllCommunityPosts();
    const allPosts = (Object.values(all).flat() as Post[]);
    const found = allPosts.find((p: any) => p.id === Number(postId));
    setPost(found || null);
    const allComments = getPostComments();
    setComments(allComments[String(postId)] || []);
  }, [postId]);

  // Simulate user id for demo
  const getUserId = () => {
    let id = localStorage.getItem('userId');
    if (!id) {
      id = 'user_' + Math.floor(Math.random() * 1000000);
      localStorage.setItem('userId', id);
    }
    return id;
  };

  const handleComment = () => {
    if (!commentText.trim() || !post) return;
    const filter = new Filter();
    const cleanText = filter.clean(commentText);
    const newComment: Comment = {
      id: Date.now(),
      postId: post.id,
      text: cleanText,
      parentId: replyTo || undefined,
      userId: anonymousComment ? 'Anonymous' : getUserId(),
      anonymous: anonymousComment
    };
    const allComments = getPostComments();
    const key = String(postId);
    const updated = [...(allComments[key] || []), newComment];
    allComments[key] = updated;
    setPostComments(allComments);
    setComments(updated);
    setCommentText('');
    setReplyTo(null);
    setAnonymousComment(false);
  };

  // Recursive render for nested comments
  const renderComments = (parentId: number | null = null, level = 0) => (
    <ul style={{ listStyle: 'none', paddingLeft: level === 0 ? 0 : 24, margin: 0 }}>
      {comments.filter(c => (c.parentId ?? null) === parentId).map(c => (
        <li key={c.id} style={{ color: '#eaf6fb', marginBottom: 8, background: '#23272f', borderRadius: 6, padding: '0.7rem 1rem', marginLeft: level > 0 ? 8 : 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>
              <span style={{ color: '#1de9b6', fontWeight: 600, fontSize: 15 }}>
                {c.anonymous ? 'Anonymous' : c.userId || 'User'}
              </span>
              {': '}{new Filter().clean(c.text)}
            </span>
            <button style={{ background: 'none', color: '#1de9b6', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600 }} onClick={() => { setReplyTo(c.id); setCommentText(''); setAnonymousComment(false); }}>Reply</button>
          </div>
          {renderComments(c.id, level + 1)}
        </li>
      ))}
    </ul>
  );

  if (!post) return <div style={{ color: '#fff', padding: 32 }}>Thread not found.</div>;

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '2rem 1rem', color: '#eaf6fb' }}>
      <h2 style={{ color: '#2979ff', fontWeight: 700 }}>{post.communityName || 'Community'} - Thread</h2>
      <div style={{ fontSize: '1.13rem', margin: '18px 0', whiteSpace: 'pre-line' }}>{new Filter().clean(post.content)}</div>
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
      <div style={{ marginTop: 32 }}>
        <h3 style={{ color: '#1de9b6', fontWeight: 600 }}>Thread Comments</h3>
        {renderComments()}
        <div style={{ display: 'flex', gap: 8, marginTop: 12, alignItems: 'center' }}>
          <input
            className="input"
            style={{ flex: 1, borderRadius: 6, border: '1px solid #2979ff', background: '#23272f', color: '#eaf6fb', padding: '0.5rem 1rem' }}
            placeholder={replyTo ? 'Reply to comment...' : 'Add a comment...'}
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleComment(); }}
          />
          <label style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#b0b3b8', fontWeight: 500, fontSize: 14 }}>
            <input type="checkbox" checked={!!anonymousComment} onChange={e => setAnonymousComment(e.target.checked)} style={{ accentColor: '#2979ff', width: 16, height: 16 }} />
            Anonymous
          </label>
          <button className="button" style={{ width: 80 }} onClick={handleComment}>
            {replyTo ? 'Reply' : 'Comment'}
          </button>
          {replyTo && (
            <button className="button" style={{ width: 80, background: '#23272f', color: '#2979ff', border: '1px solid #2979ff' }} onClick={() => { setReplyTo(null); setCommentText(''); setAnonymousComment(false); }}>
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreadPage;
