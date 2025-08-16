// file removed
import React, { useState } from 'react';
import ChatWindow from './ChatWindow';
import './ChatSidebar.css';

// Aggregate all users from posts, comments, joined communities, and fallback demo users
const getAllUsers = () => {
  let users: { id: string; name: string }[] = [];
  // 1. From posts
  try {
    const postsObj = JSON.parse(localStorage.getItem('communityPosts') || '{}');
    Object.values(postsObj).forEach((arr: any) => {
      (arr as any[]).forEach(post => {
        if (post.userId && post.userId !== 'Anonymous' && !users.find(u => u.id === post.userId)) {
          users.push({ id: post.userId, name: post.userId });
        }
      });
    });
  } catch {}
  // 2. From comments
  try {
    const commentsObj = JSON.parse(localStorage.getItem('postComments') || '{}');
    Object.values(commentsObj).forEach((arr: any) => {
      (arr as any[]).forEach(comment => {
        if (comment.userId && comment.userId !== 'Anonymous' && !users.find(u => u.id === comment.userId)) {
          users.push({ id: comment.userId, name: comment.userId });
        }
      });
    });
  } catch {}
  // 3. From joinedCommunities (simulate users who joined)
  try {
    const joined = JSON.parse(localStorage.getItem('joinedCommunities') || '[]');
    joined.forEach((id: any) => {
      const uid = 'user_' + id;
      if (!users.find(u => u.id === uid)) {
        users.push({ id: uid, name: uid });
      }
    });
  } catch {}
  // 4. Always add demo users for testing
  const demoUsers = [
    { id: 'user_1', name: 'Jane' },
    { id: 'user_2', name: 'Alex' },
    { id: 'user_3', name: 'Priya' }
  ];
  demoUsers.forEach(demo => {
    if (!users.find(u => u.id === demo.id)) users.push(demo);
  });
  // 5. Remove duplicates
  users = users.filter((u, i, arr) => arr.findIndex(x => x.id === u.id) === i);
  // 6. Overwrite allUsers in localStorage with demo users for testing
  localStorage.setItem('allUsers', JSON.stringify(users));
  return users;
};

// Demo: get current user id
const getCurrentUser = () => {
  let id = localStorage.getItem('userId');
  if (!id) {
    id = 'user_' + Math.floor(Math.random() * 1000000);
    localStorage.setItem('userId', id);
    // Add to allUsers if not present
    const users = getAllUsers();
    if (!users.find((u: any) => u.id === id)) {
      users.push({ id, name: 'You' });
      localStorage.setItem('allUsers', JSON.stringify(users));
    }
  }
  return id;
};

// ChatSidebar removed: feature disabled as requested
const ChatSidebar: React.FC = () => null;

export default ChatSidebar;
