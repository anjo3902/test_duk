
import React, { useState } from 'react';

interface User {
  id: string;
  name: string;
}

const demoUsers: User[] = [
  { id: 'user_1', name: 'Jane' },
  { id: 'user_2', name: 'Alex' },
  { id: 'user_3', name: 'Priya' }
];

const getCurrentUser = () => {
  let id = localStorage.getItem('userId');
  if (!id) {
    id = 'user_' + Math.floor(Math.random() * 1000000);
    localStorage.setItem('userId', id);
  }
  return id;
};

interface Message {
  id: number;
  author: string;
  text: string;
  time: string;
  mediaType?: 'image' | 'video' | 'audio';
  mediaUrl?: string;
}

const getMessages = (userA: string, userB: string): Message[] => {
  const keyAtoB = `chat_${userA}_to_${userB}`;
  const keyBtoA = `chat_${userB}_to_${userA}`;
  const msgsAtoB: Message[] = JSON.parse(localStorage.getItem(keyAtoB) || '[]');
  const msgsBtoA: Message[] = JSON.parse(localStorage.getItem(keyBtoA) || '[]');
  return [...msgsAtoB, ...msgsBtoA].sort((a, b) => a.id - b.id);
};

const addMessage = (from: string, to: string, text: string, mediaType?: 'image' | 'video' | 'audio', mediaUrl?: string) => {
  const key = `chat_${from}_to_${to}`;
  const msgs: Message[] = JSON.parse(localStorage.getItem(key) || '[]');
  msgs.push({
    id: Date.now(),
    author: from,
    text,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    ...(mediaType && mediaUrl ? { mediaType, mediaUrl } : {})
  });
  localStorage.setItem(key, JSON.stringify(msgs));
};

const Chat: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [input, setInput] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const currentUserId = getCurrentUser();
  const otherUsers = demoUsers.filter(u => u.id !== currentUserId);
  const messages: Message[] = selectedUser ? getMessages(currentUserId, selectedUser.id) : [];

  const handleSend = () => {
    if (!selectedUser) return;
    if (input.trim() || mediaFile) {
      if (mediaFile) {
        const reader = new FileReader();
        reader.onload = e => {
          const url = e.target?.result as string;
          let type: 'image' | 'video' | 'audio' | undefined;
          if (mediaFile.type.startsWith('image/')) type = 'image';
          else if (mediaFile.type.startsWith('video/')) type = 'video';
          else if (mediaFile.type.startsWith('audio/')) type = 'audio';
          addMessage(currentUserId, selectedUser.id, input, type, url);
          setRefresh(r => r + 1);
        };
        reader.readAsDataURL(mediaFile);
        setMediaFile(null);
        setInput('');
      } else {
        addMessage(currentUserId, selectedUser.id, input);
        setInput('');
        setRefresh(r => r + 1);
      }
    }
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)', background: '#181c24' }}>
      {/* Sidebar user list */}
      <div style={{ width: 280, background: '#23272f', borderRight: '1px solid #222', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '18px 20px', fontWeight: 700, color: '#1de9b6', fontSize: 22, borderBottom: '1px solid #222', background: '#23272f' }}>Chats</div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {otherUsers.map(user => (
            <div key={user.id} onClick={() => setSelectedUser(user)} style={{ cursor: 'pointer', padding: '16px 18px', borderBottom: '1px solid #23272f', background: selectedUser?.id === user.id ? '#1a2233' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#2979ff', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18 }}>{user.name[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, color: '#eaf6fb', fontSize: 16 }}>{user.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Main chat area */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(23,32,42,0.98)' }}>
        {selectedUser ? (
          <div style={{ width: '100%', maxWidth: 480, minWidth: 260, height: '80vh', display: 'flex', flexDirection: 'column', background: '#23272f', borderRadius: 12, boxShadow: '0 2px 8px #0003' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #222', color: '#fff', fontWeight: 600, fontSize: 18 }}>{selectedUser.name}</div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {messages.map(msg => (
                <div key={msg.id} style={{ alignSelf: msg.author === currentUserId ? 'flex-end' : 'flex-start', background: msg.author === currentUserId ? 'linear-gradient(90deg,#1de9b6,#2979ff)' : '#23272f', color: msg.author === currentUserId ? '#fff' : '#eaf6fb', borderRadius: 16, padding: '8px 16px', maxWidth: '70%', fontSize: 15, boxShadow: msg.author === currentUserId ? '0 2px 8px #2979ff33' : '0 2px 8px #0003', position: 'relative', wordBreak: 'break-word' }}>
                  {msg.text && <span>{msg.text}</span>}
                  {msg.mediaType === 'image' && msg.mediaUrl && (
                    <img src={msg.mediaUrl} alt="sent" style={{ maxWidth: 180, maxHeight: 180, borderRadius: 8, marginTop: 8 }} />
                  )}
                  {msg.mediaType === 'video' && msg.mediaUrl && (
                    <video controls style={{ maxWidth: 220, maxHeight: 180, borderRadius: 8, marginTop: 8 }}>
                      <source src={msg.mediaUrl} />
                    </video>
                  )}
                  {msg.mediaType === 'audio' && msg.mediaUrl && (
                    <audio controls style={{ width: 180, marginTop: 8 }}>
                      <source src={msg.mediaUrl} />
                    </audio>
                  )}
                  <span style={{ fontSize: 11, color: '#b0b3b8', marginLeft: 8, float: 'right' }}>{msg.time || ''}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderTop: '1px solid #222', background: '#202c33', gap: 8 }}>
              <input
                type="file"
                accept="image/*,video/*,audio/*"
                style={{ display: 'none' }}
                id="media-upload"
                onChange={e => {
                  if (e.target.files && e.target.files[0]) setMediaFile(e.target.files[0]);
                }}
              />
              <label htmlFor="media-upload" style={{ background: '#2a3942', color: '#fff', borderRadius: '50%', width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 20 }} title="Attach media">
                📎
              </label>
              <input
                type="text"
                placeholder="Type a message…"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                style={{ flex: 1, padding: '0.7rem 1rem', borderRadius: 20, border: 'none', background: '#2a3942', color: '#fff', fontSize: 16, outline: 'none', marginRight: 12 }}
              />
              {mediaFile && (
                <span style={{ color: '#25d366', fontSize: 13, marginRight: 8 }}>{mediaFile.name}</span>
              )}
              <button onClick={handleSend} style={{ background: '#25d366', color: '#fff', border: 'none', borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, cursor: 'pointer' }}>Send</button>
            </div>
          </div>
        ) : (
          <div style={{ color: '#b0b3b8', fontSize: 20, textAlign: 'center' }}>Select a user to start chatting.</div>
        )}
      </div>
    </div>
  );
};

export default Chat;
