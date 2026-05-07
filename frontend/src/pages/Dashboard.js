import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ChatInterface from '../components/ChatInterface';
import RoutineTracker from '../components/RoutineTracker';
import './Dashboard.css';
import { FiMessageCircle, FiCalendar, FiLogOut, FiUser } from 'react-icons/fi';

/**
 * Dashboard Component
 * 
 * This is the main page after login. It contains:
 * - Navigation sidebar
 * - Chat interface for AI conversations
 * - Routine tracker for daily habits
 */
const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' or 'routine'

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>AI Assistant</h2>
          <p className="user-greeting">Hello, {user?.name || 'User'}!</p>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <FiMessageCircle className="nav-icon" />
            <span>Chat</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'routine' ? 'active' : ''}`}
            onClick={() => setActiveTab('routine')}
          >
            <FiCalendar className="nav-icon" />
            <span>Routine</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-button" onClick={handleLogout}>
            <FiLogOut className="nav-icon" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {activeTab === 'chat' && <ChatInterface />}
        {activeTab === 'routine' && <RoutineTracker />}
      </main>
    </div>
  );
};

export default Dashboard;


