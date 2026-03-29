import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import './Login.css';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if ((username === 'admin' || username === 'admin@kings.com') && password === 'admin') {
      login();
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try admin/admin.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-overlay"></div>
      <div className="login-box glass-panel">
        <div className="login-header">
          <div className="logo-icon pool-ball large">8</div>
          <h1 className="glowing-text">King's Billiards</h1>
          <p>Premium Lounge Management</p>
        </div>
        
        <form onSubmit={handleLogin} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="input-group">
            <User size={20} className="input-icon" />
            <input 
              type="text" 
              placeholder="Username or Email" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <Lock size={20} className="input-icon" />
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button 
              type="button" 
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          <button type="submit" className="login-btn">
            Secure Login
          </button>
        </form>
      </div>
    </div>
  );
}
