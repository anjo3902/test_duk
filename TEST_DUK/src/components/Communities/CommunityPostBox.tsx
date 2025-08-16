import React, { useState } from 'react';
import { Filter } from 'bad-words';


interface MediaFile {
  file: File;
  url: string;
  type: 'image' | 'video' | 'audio';
}

interface CommunityPostBoxProps {
  onPost: (content: string, media: MediaFile[], anonymous: boolean, userId: string) => void;
}

// Simulate user id for demo
const getUserId = () => {
  let id = localStorage.getItem('userId');
  if (!id) {
    id = 'user_' + Math.floor(Math.random() * 1000000);
    localStorage.setItem('userId', id);
  }
  return id;
};

const CommunityPostBox: React.FC<CommunityPostBoxProps> = ({ onPost }) => {
  const [content, setContent] = useState('');
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [anonymous, setAnonymous] = useState(false);

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newMedia: MediaFile[] = [];
    Array.from(files).forEach(file => {
      let type: MediaFile['type'] | null = null;
      if (file.type.startsWith('image/')) type = 'image';
      else if (file.type.startsWith('video/')) type = 'video';
      else if (file.type.startsWith('audio/')) type = 'audio';
      if (type) {
        newMedia.push({ file, url: URL.createObjectURL(file), type });
      }
    });
    setMedia([...media, ...newMedia]);
    e.target.value = '';
  };

  const handleRemoveMedia = (idx: number) => {
    setMedia(media.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && media.length === 0) return;
    const userId = anonymous ? 'Anonymous' : getUserId();
    // Use bad-words library for profanity filtering
    const filter = new Filter();
    const censoredContent = filter.clean(content);
    const censoredMedia = media.map(m => ({
      ...m,
      file: m.file,
      url: m.url
    }));
    onPost(censoredContent, censoredMedia, anonymous, userId);
    setContent('');
    setMedia([]);
    setAnonymous(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '1.5rem 0', background: '#23272f', borderRadius: 12, padding: '1.2rem 1.5rem', boxShadow: '0 1px 8px #0005', position: 'relative' }}>
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Share something with the community..."
        style={{ width: '100%', minHeight: 70, borderRadius: 8, border: 'none', padding: 12, fontSize: '1.08rem', background: '#181c24', color: '#eaf6fb', resize: 'vertical', marginBottom: 12 }}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
        <label style={{ cursor: 'pointer', color: '#2979ff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 18 }}>📷</span> Photo
          <input type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={handleMediaChange} />
        </label>
        <label style={{ cursor: 'pointer', color: '#1de9b6', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 18 }}>🎬</span> Video
          <input type="file" accept="video/*" multiple style={{ display: 'none' }} onChange={handleMediaChange} />
        </label>
        <label style={{ cursor: 'pointer', color: '#a259ff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 18 }}>🎤</span> Audio
          <input type="file" accept="audio/*" multiple style={{ display: 'none' }} onChange={handleMediaChange} />
        </label>
      </div>
      {media.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 10 }}>
          {media.map((m, idx) => (
            <div key={idx} style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', background: '#181c24', boxShadow: '0 1px 4px #0003', padding: 6 }}>
              {m.type === 'image' && <img src={m.url} alt="preview" style={{ maxWidth: 120, maxHeight: 90, borderRadius: 6 }} />}
              {m.type === 'video' && <video src={m.url} controls style={{ maxWidth: 140, maxHeight: 90, borderRadius: 6 }} />}
              {m.type === 'audio' && <audio src={m.url} controls style={{ width: 120 }} />}
              <button type="button" onClick={() => handleRemoveMedia(idx)} style={{ position: 'absolute', top: 2, right: 2, background: '#ff1744', color: '#fff', border: 'none', borderRadius: '50%', width: 22, height: 22, fontWeight: 700, cursor: 'pointer', fontSize: 14, lineHeight: '22px', padding: 0 }}>×</button>
            </div>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#b0b3b8', fontWeight: 500, fontSize: 15 }}>
          <input type="checkbox" checked={anonymous} onChange={e => setAnonymous(e.target.checked)} style={{ accentColor: '#2979ff', width: 18, height: 18 }} />
          Post as Anonymous
        </label>
        <button type="submit" style={{ background: 'linear-gradient(90deg, #2979ff 0%, #1de9b6 100%)', color: '#fff', border: 'none', borderRadius: 8, padding: '0.7rem 1.7rem', fontWeight: 700, fontSize: '1.08rem', cursor: 'pointer', boxShadow: '0 1px 4px #0002' }}>
          Post
        </button>
      </div>
      <div style={{ clear: 'both' }} />
    </form>
  );
};

export default CommunityPostBox;
