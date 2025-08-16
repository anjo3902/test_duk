// file removed
import React, { useEffect, useRef, useState } from 'react';
import MessageInput from './MessageInput';
import './ChatWindow.css';
import { useLocation } from 'react-router-dom';

interface ChatWindowProps {
  onClose: () => void;
  peerUser?: { id: string; name: string };
}

const getCurrentUser = () => {
  let id = localStorage.getItem('userId');
  if (!id) {
    id = 'user_' + Math.floor(Math.random() * 1000000);
    localStorage.setItem('userId', id);
  }
  return id;
};

// Always use a unique chat key for each user pair (order matters for privacy)
const getChatKey = (userA: string, userB: string) => {
  // WhatsApp-style: always use currentUserId + peerUserId (not sorted)
  return `chat_${userA}_to_${userB}`;
};


// Get all messages between userA and userB (both directions)
const getMessages = (userA: string, userB: string) => {
  const key1 = getChatKey(userA, userB);
  const key2 = getChatKey(userB, userA);
  const msgs1 = JSON.parse(localStorage.getItem(key1) || '[]');
  const msgs2 = JSON.parse(localStorage.getItem(key2) || '[]');
  // Merge and sort by id (timestamp)
  return [...msgs1, ...msgs2].sort((a, b) => a.id - b.id);
};


// Store outgoing message only in the correct direction
const addMessage = (userA: string, userB: string, msg: any) => {
  const keyAtoB = getChatKey(userA, userB);
  const msgsAtoB = JSON.parse(localStorage.getItem(keyAtoB) || '[]');
  msgsAtoB.push(msg);
  localStorage.setItem(keyAtoB, JSON.stringify(msgsAtoB));
};

const ChatWindow: React.FC<ChatWindowProps> = ({ onClose, peerUser }) => {
  const location = useLocation();
  const isChatPage = location.pathname === '/chat';
  const currentUserId = getCurrentUser();
  const [messages, setMessagesState] = useState<any[]>([]);

  // Always load messages for the selected user (ensures unique chat per user)
  useEffect(() => {
    if (peerUser) {
      const msgs = getMessages(currentUserId, peerUser.id);
      setMessagesState(msgs);
    }
  }, [peerUser?.id, currentUserId]);
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mark all messages as read and scroll to bottom when opening chat or messages change
  useEffect(() => {
    if (!peerUser) return;
    if (messages.length) {
      // Mark all messages from peer as read (only in peer->currentUser direction)
      const keyBtoA = getChatKey(peerUser.id, currentUserId);
      const msgsBtoA = JSON.parse(localStorage.getItem(keyBtoA) || '[]');
      const updatedBtoA = msgsBtoA.map((msg: any) =>
        msg.author !== currentUserId ? { ...msg, read: true } : msg
      );
      localStorage.setItem(keyBtoA, JSON.stringify(updatedBtoA));
      setMessagesState(messages);
    }
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    // eslint-disable-next-line
  }, [peerUser?.id, messages.length]);

  const handleSend = (text: string) => {
    if (!peerUser) return;
    // Always reload from storage to avoid race conditions
    const prev = getMessages(currentUserId, peerUser.id);
    const newMsg = { id: Date.now(), author: currentUserId, text, type: 'text', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    addMessage(currentUserId, peerUser.id, newMsg);
    const updated = [...prev, newMsg];
    setMessagesState([...updated]);
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  if (!peerUser) {
    return (
      <div className={isChatPage ? 'chat-window chat-window-static' : 'chat-window'}>
        <div className="chat-header">
          <span>Chat</span>
          {onClose && !isChatPage && (
            <button onClick={onClose}>×</button>
          )}
        </div>
        <div style={{ padding: 24, color: '#b0b3b8' }}>Select a user to start chatting.</div>
      </div>
    );
  }

  return (
    <div className={isChatPage ? 'chat-window chat-window-static' : 'chat-window'}>
      <div className="chat-messages" style={{ background: '#181c24', paddingBottom: 8, borderRadius: 12 }}>
        {messages.map((msg: any) => (
          <div key={msg.id} style={{ display: 'flex', flexDirection: msg.author === currentUserId ? 'row-reverse' : 'row', alignItems: 'flex-end', marginBottom: 10 }}>
            <div style={{
              background: msg.author === currentUserId ? 'linear-gradient(90deg,#1de9b6,#2979ff)' : '#23272f',
              color: msg.author === currentUserId ? '#fff' : '#eaf6fb',
              borderRadius: 16,
              padding: '8px 16px',
              maxWidth: '70%',
              fontSize: 15,
              boxShadow: msg.author === currentUserId ? '0 2px 8px #2979ff33' : '0 2px 8px #0003',
              marginLeft: msg.author === currentUserId ? 0 : 8,
              marginRight: msg.author === currentUserId ? 8 : 0,
              position: 'relative'
            }}>
              {msg.text}
              <span style={{ fontSize: 11, color: '#b0b3b8', marginLeft: 8, marginRight: -8, float: 'right' }}>{msg.time || ''}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
        {typing && <div className="chat-typing">{peerUser.name} is typing…</div>}
      </div>
      <MessageInput onSend={handleSend} />
    </div>
  );
};

export default ChatWindow;
