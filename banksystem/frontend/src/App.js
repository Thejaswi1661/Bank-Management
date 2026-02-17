import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import AccountList from './components/AccountList';
import CreateAccount from './components/CreateAccount';
import Transaction from './components/Transaction';

function App() {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [activeView, setActiveView] = useState('list');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const API_URL = 'http://localhost:8080/api';

  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role'); // Changed from 'roles'
    const accountId = localStorage.getItem('accountId');
    
    if (token && username) {
      setIsAuthenticated(true);
      setUserInfo({ username, role, accountId });
      fetchAccounts();
    }
  }, []);

  const fetchAccounts = async () => {
    try {
      const token = localStorage.getItem('token');
      const role = localStorage.getItem('role');
      
      const endpoint = role === 'ADMIN' 
        ? `${API_URL}/accounts` 
        : `${API_URL}/accounts/my-account`;
      
      const response = await fetch(endpoint, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setAccounts(role === 'ADMIN' ? data : [data]);
      }
    } catch (error) {
      console.error('Error fetching accounts:', error);
    }
  };

  const handleLoginSuccess = (data) => {
    setIsAuthenticated(true);
    setUserInfo({ username: data.username, role: data.role, accountId: data.accountId });
    fetchAccounts();
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setUserInfo(null);
    setAccounts([]);
  };

  const isAdmin = userInfo?.role === 'ADMIN';
  const isUser = userInfo?.role === 'USER';

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-content">
          <h1>Bank Management System</h1>
          <div className="user-info">
            <span>Welcome, {userInfo?.username} ({isAdmin ? 'Admin' : 'User'})</span>
            <div className="user-menu-container">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)} 
                className="btn-user-icon" 
                title="User Menu"
              >
                👤
              </button>
              {showUserMenu && (
                <div className="user-dropdown">
                  <button onClick={handleLogout} className="dropdown-item">
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        <nav>
          {isAdmin && (
            <>
              <button onClick={() => setActiveView('list')} className={activeView === 'list' ? 'active' : ''}>
                All Accounts
              </button>
              <button onClick={() => setActiveView('create')} className={activeView === 'create' ? 'active' : ''}>
                Create Account
              </button>
            </>
          )}
          { isUser && (
            <button onClick={() => setActiveView('transaction')} className={activeView === 'transaction' ? 'active' : ''}>
              Transaction
            </button>
          )}
          {isUser && (
            <button onClick={() => setActiveView('myaccount')} className={activeView === 'myaccount' ? 'active' : ''}>
              My Account
            </button>
          )}
        </nav>
      </header>

      <main className="App-main">
        {activeView === 'list' && isAdmin && (
          <AccountList 
            accounts={accounts} 
            onRefresh={fetchAccounts}
            onSelectAccount={setSelectedAccount}
          />
        )}
        {activeView === 'create' && isAdmin && (
          <CreateAccount 
            onAccountCreated={() => {
              fetchAccounts();
              setActiveView('list');
            }}
          />
        )}
        {activeView === 'transaction' && (
          <Transaction 
            accounts={isUser ? accounts.filter(a => a.id === userInfo.accountId) : accounts}
            onTransactionComplete={fetchAccounts}
            userAccountId={userInfo?.accountId}
          />
        )}
        {activeView === 'myaccount' && isUser && (
          <AccountList 
            accounts={accounts.filter(a => a.id === userInfo.accountId)} 
            onRefresh={fetchAccounts}
            onSelectAccount={setSelectedAccount}
          />
        )}
      </main>
    </div>
  );
}

export default App;
