import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Community from './pages/Community';
import CommunityList from './components/Communities/CommunityList';

import Navbar from './components/Layout/Navbar';
import Sidebar from "./components/Layout/Sidebar";
import ThreadPage from './pages/ThreadPage';

import ChatSidebar from './components/Chat/ChatSidebar';
import './styles/darkmode.css';

const MainLayout: React.FC = () => (
  <div style={{ display: 'flex', minHeight: '100vh' }}>
    <Sidebar />
    <div style={{ flex: 1, position: 'relative' }}>
      <Navbar />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/communities" element={<CommunityList />} />
        <Route path="/community/:communityId" element={<Community />} />
        <Route path="/thread/:postId" element={<ThreadPage />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      <ChatSidebar />
    </div>
  </div>
);


import Signup from './pages/Signup';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/*" element={<RequireAuth><MainLayout /></RequireAuth>} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

// Simple auth wrapper (for demonstration, replace with real logic)
const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isLoggedIn = Boolean(localStorage.getItem('user'));
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <>{children}</>;
};
export default App;