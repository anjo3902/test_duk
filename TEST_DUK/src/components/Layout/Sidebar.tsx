import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Link to="/home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img src="/logo192.svg" alt="WhatTheDUK Logo" style={{ height: 32, marginRight: 8, verticalAlign: 'middle' }} />
          <span className="sidebar-title" style={{ color: '#1de9b6' }}>WhatTheDUK</span>
        </Link>
      </div>
      <ul className="sidebar-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/communities">Communities</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/chat">Chat</Link></li>
        <li>
          <a
            href="#logout"
            className="sidebar-links-logout"
            onClick={e => {
              e.preventDefault();
              localStorage.removeItem('user');
              window.location.href = '/login';
            }}
          >
            Log Out
          </a>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
