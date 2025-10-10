import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/Auth';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    navigate('/profile');
  };

  return (
    <header className="app-header">
      <h1>Contact Book</h1>
      <div className="header-user">
        <span className="user-email">{user.email}</span>
        <div className="header-buttons">
          <button onClick={handleProfileClick} className="profile-btn">
            Profile
          </button>
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;