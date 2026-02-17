import React, { useState } from 'react';

const Login = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [message, setMessage] = useState({ text: '', type: '' });
  const API_URL = 'http://localhost:8080/api';

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', data.username);
        localStorage.setItem('role', data.role); // Changed from 'roles' to 'role'
        localStorage.setItem('accountId', data.accountId || '');
        onLoginSuccess(data);
      } else {
        const error = await response.text();
        setMessage({ text: error, type: 'error' });
      }
    } catch (error) {
      setMessage({ text: 'Login failed: ' + error.message, type: 'error' });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Bank Management System</h2>
        <p>Please login to continue</p>
        
        {message.text && (
          <div className={`message ${message.type}`}>{message.text}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn-primary">Login</button>
        </form>

        {/* <div className="demo-credentials">
          <p><strong>Demo Credentials:</strong></p>
          <p>Admin: admin / admin123</p>
          <p>User: user1 / user123</p>
        </div> */}
      </div>
    </div>
  );
};

export default Login;
