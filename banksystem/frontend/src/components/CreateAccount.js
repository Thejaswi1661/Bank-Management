import React, { useState } from 'react';

const CreateAccount = ({ onAccountCreated }) => {
  const [formData, setFormData] = useState({
    accountHolderName: '',
    accountNumber: '',
    balance: '',
    username: '',      // ✅ Add username
    password: ''       // ✅ Add password
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [createdCredentials, setCreatedCredentials] = useState(null);
  const API_URL = 'http://localhost:8080/api';

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate account number length
    if (formData.accountNumber.length < 8 || formData.accountNumber.length > 16) {
      setMessage({ text: 'Account number must be between 8 and 16 characters', type: 'error' });
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/accounts/create-with-user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          accountHolderName: formData.accountHolderName,
          accountNumber: formData.accountNumber,
          balance: parseFloat(formData.balance),
          username: formData.username,
          password: formData.password
        })
      });

      if (response.ok) {
        const data = await response.json();
        setMessage({ text: 'Account and user created successfully!', type: 'success' });
        setCreatedCredentials({
          username: formData.username,
          password: formData.password,
          accountNumber: formData.accountNumber
        });
        setFormData({ accountHolderName: '', accountNumber: '', balance: '', username: '', password: '' });
        
        setTimeout(() => {
          onAccountCreated();
        }, 3000);
      } else {
        const error = await response.text();
        setMessage({ text: error || 'Failed to create account', type: 'error' });
      }
    } catch (error) {
      setMessage({ text: 'Error creating account: ' + error.message, type: 'error' });
    }
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Create New Account</h2>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {createdCredentials && (
        <div className="message success" style={{ marginBottom: '1rem' }}>
          <h3>✅ Account Created Successfully!</h3>
          <p><strong>Account Number:</strong> {createdCredentials.accountNumber}</p>
          <p><strong>Username:</strong> {createdCredentials.username}</p>
          <p><strong>Password:</strong> {createdCredentials.password}</p>
          <p style={{ fontSize: '0.9rem', marginTop: '1rem' }}>
            ⚠️ Please share these credentials with the user. They won't be shown again!
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Account Holder Name</label>
          <input
            type="text"
            value={formData.accountHolderName}
            onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Account Number</label>
          <input
            type="text"
            value={formData.accountNumber}
            onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Initial Balance</label>
          <input
            type="number"
            step="0.01"
            value={formData.balance}
            onChange={(e) => setFormData({ ...formData, balance: e.target.value })}
            required
          />
        </div>

        <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #e0e0e0' }} />
        
        <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>User Login Credentials</h3>

        <div className="form-group">
          <label>Username (for login)</label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Password (for login)</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            minLength="6"
          />
          <small style={{ color: '#666', fontSize: '0.85rem' }}>Minimum 6 characters</small>
        </div>

        <button type="submit" className="btn-primary">Create Account & User</button>
      </form>
    </div>
  );
};

export default CreateAccount;
