import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import ContactDetail from './components/ContactDetail';
import Login from './components/Login';
import Register from './components/Register';
import UserProfile from './components/UserProfile';
import Header from './components/Header';
import { authAPI } from './services/authAPI';
import type { User } from './types/Auth';
import './App.css';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const currentUser = authAPI.getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const handleLogin = () => {
    const currentUser = authAPI.getCurrentUser();
    setUser(currentUser);
  };

  const handleLogout = async () => {
    await authAPI.logout();
    setUser(null);
  };

  const handleUserDeleted = () => {
    setUser(null);
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        {user && <Header user={user} onLogout={handleLogout} />}
        
        <main className="app-main">
          <Routes>
            {/* Public routes */}
            <Route 
              path="/login" 
              element={user ? <Navigate to="/contacts" /> : <Login onLogin={handleLogin} />} 
            />
            <Route 
              path="/register" 
              element={user ? <Navigate to="/contacts" /> : <Register onRegister={handleLogin} />} 
            />
            
            {/* Protected routes */}
            <Route 
              path="/" 
              element={user ? <Navigate to="/contacts" /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/contacts" 
              element={user ? <ContactList /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/contacts/new" 
              element={user ? <ContactForm /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/contacts/:id" 
              element={user ? <ContactDetail /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/contacts/:id/edit" 
              element={user ? <ContactForm isEdit={true} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/profile" 
              element={user ? <UserProfile user={user} onUserDeleted={handleUserDeleted} /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
