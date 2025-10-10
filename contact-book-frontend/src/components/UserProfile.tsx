import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/authAPI';
import type { User } from '../types/Auth';
import './UserProfile.css';

interface UserProfileProps {
  user: User;
  onUserDeleted: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onUserDeleted }) => {
  const navigate = useNavigate();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteAccount = async () => {
    setLoading(true);
    setError(null);

    try {
      await authAPI.deleteAccount(user.id);
      console.log('Account deleted successfully');
      
      // Call the callback to update parent component
      onUserDeleted();
      
      // Navigate to login page
      navigate('/login');
    } catch (err: any) {
      console.error('Delete account error:', err);
      const errorMessage = err.response?.data?.error || 
                          err.response?.data?.message || 
                          'Failed to delete account. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
      setShowDeleteConfirm(false);
    }
  };

  const confirmDelete = () => {
    setShowDeleteConfirm(true);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setError(null);
  };

  return (
    <div className="user-profile">
      <div className="user-profile-card">
        <div className="user-profile-header">
          <h2 className="profile-title">Account Settings</h2>
          <p className="profile-subtitle">Manage your account preferences</p>
        </div>

        <div className="user-info-section">
          <div className="info-item">
            <label className="info-label">Email Address</label>
            <div className="info-value">{user.email}</div>
          </div>
          
          <div className="info-item">
            <label className="info-label">Member Since</label>
            <div className="info-value">
              {new Date(user.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
          
          <div className="info-item">
            <label className="info-label">Total Contacts</label>
            <div className="info-value">{user.contacts_count}</div>
          </div>
        </div>

 

        <div className="danger-zone">
          <h3 className="danger-title">Delete Account?</h3>
          <p className="danger-description">
            Once you delete your account, there is no going back. This will permanently delete your account and all your contacts.
          </p>
          
          {!showDeleteConfirm ? (
            <button
              onClick={confirmDelete}
              className="delete-account-btn"
            >
              Delete Account
            </button>
          ) : (
            <div className="delete-confirmation">
              <p className="confirm-text">
                Are you sure you want to delete your account? This action cannot be undone and will delete all your contacts.
              </p>
              <div className="confirm-buttons">
                <button
                  onClick={handleDeleteAccount}
                  disabled={loading}
                  className={`confirm-delete-btn ${loading ? 'loading' : ''}`}
                >
                  {loading ? (
                    <>
                      <svg className="loading-spinner" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" fill="currentColor" />
                      </svg>
                      Deleting...
                    </>
                  ) : (
                    'Yes, Delete Account'
                  )}
                </button>
                <button
                  onClick={cancelDelete}
                  disabled={loading}
                  className="cancel-delete-btn"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;