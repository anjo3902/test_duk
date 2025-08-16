import React, { useRef, useState } from 'react';
import './Profile.css';

const defaultUser = {
  username: 'Perfect-Goat8879',
  handle: 'u/Perfect-Goat8879',
  photo: 'https://www.redditstatic.com/avatars/avatar_default_02_24A0ED.png',
  about: '',
  socials: [] as string[],
};

const Profile: React.FC = () => {
  const [user, setUser] = useState(defaultUser);
  const [editingName, setEditingName] = useState(false);
  const [editingAbout, setEditingAbout] = useState(false);
  const [newSocial, setNewSocial] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = ev => {
        setUser(u => ({ ...u, photo: ev.target?.result as string }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Profile link copied!');
  };

  const handleAddSocial = () => {
    if (newSocial.trim()) {
      setUser(u => ({ ...u, socials: [...u.socials, newSocial.trim()] }));
      setNewSocial('');
    }
  };

  return (
    <div className="profile-outer">
      <div className="profile-cover-gradient" />
      <div className="profile-main-card">
        <div className="profile-avatar-row">
          <div className="profile-avatar-wrap">
            <img src={user.photo} alt="profile avatar" className="profile-avatar" />
            <button
              className="profile-avatar-upload"
              title="Change profile photo"
              onClick={() => fileInputRef.current?.click()}
            >
              <span role="img" aria-label="upload">📷</span>
            </button>
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              ref={fileInputRef}
              onChange={handlePhotoChange}
            />
          </div>
          <button className="profile-share-btn" title="Share profile" onClick={handleShare}>
            <span role="img" aria-label="share">↗️</span>
          </button>
        </div>
        <div className="profile-username">
          {editingName ? (
            <input
              value={user.username}
              onChange={e => setUser(u => ({ ...u, username: e.target.value }))}
              onBlur={() => setEditingName(false)}
              onKeyDown={e => e.key === 'Enter' && setEditingName(false)}
              autoFocus
              style={{
                background: 'transparent',
                color: '#eaf6fb',
                border: '1.5px solid #b0b3b8',
                borderRadius: 6,
                fontSize: '1.5rem',
                fontWeight: 700,
                textAlign: 'center',
                marginBottom: 2,
                width: '100%'
              }}
            />
          ) : (
            <span onClick={() => setEditingName(true)} style={{ cursor: 'pointer' }}>{user.username}</span>
          )}
        </div>
        <div className="profile-handle">{user.handle}</div>
        <div className="profile-social-section">
          <div className="profile-social-input-row">
            <input
              className="profile-social-input"
              type="text"
              placeholder="Add social link (e.g. https://twitter.com/...)"
              value={newSocial}
              onChange={e => setNewSocial(e.target.value)}
            />
            <button className="profile-social-btn" onClick={handleAddSocial}>
              + Add Social Link
            </button>
          </div>
          <div className="profile-social-list">
            {user.socials.map((s, i) => {
              let icon = '🔗';
              if (s.includes('twitter.com')) icon = '🐦';
              else if (s.includes('facebook.com')) icon = '📘';
              else if (s.includes('instagram.com')) icon = '📸';
              else if (s.includes('linkedin.com')) icon = '💼';
              else if (s.includes('github.com')) icon = '🐙';
              return (
                <div className="profile-social-card" key={i}>
                  <span className="profile-social-icon">{icon}</span>
                  <a href={s} target="_blank" rel="noopener noreferrer" className="profile-social-link">{s}</a>
                  <button
                    className="profile-social-remove"
                    title="Remove"
                    onClick={() => setUser(u => ({ ...u, socials: u.socials.filter((_, idx) => idx !== i) }))}
                  >✕</button>
                </div>
              );
            })}
          </div>
        </div>
        <div className="profile-section">
          <div className="profile-section-header">About</div>
          <div className="profile-section-content">
            {editingAbout ? (
              <textarea
                value={user.about}
                onChange={e => setUser(u => ({ ...u, about: e.target.value }))}
                onBlur={() => setEditingAbout(false)}
                onKeyDown={e => e.key === 'Enter' && setEditingAbout(false)}
                autoFocus
                style={{
                  background: 'transparent',
                  color: '#eaf6fb',
                  border: '1.5px solid #b0b3b8',
                  borderRadius: 6,
                  fontSize: '1rem',
                  width: '100%',
                  minHeight: 48,
                  resize: 'vertical',
                  padding: 8
                }}
              />
            ) : (
              <span onClick={() => setEditingAbout(true)} style={{ cursor: 'pointer' }}>
                {user.about || <span style={{ color: '#b0b3b8' }}>No information yet.</span>}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;