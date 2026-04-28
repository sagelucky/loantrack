import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Layout from './components/Layout';
import AdminDashboard from './pages/AdminDashboard';
import LenderDashboard from './pages/LenderDashboard';
import BorrowerDashboard from './pages/BorrowerDashboard';
import AnalystDashboard from './pages/AnalystDashboard';
import LoanManagement from './pages/LoanManagement';
import ReportsAnalytics from './pages/ReportsAnalytics';
import ProfileSettings from './pages/ProfileSettings';
import { User } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = (email: string, password: string) => {
    // Simulate authentication logic
    let role: 'admin' | 'lender' | 'borrower' | 'analyst' = 'borrower';
    
    if (email.includes('admin')) role = 'admin';
    else if (email.includes('lender')) role = 'lender';
    else if (email.includes('analyst')) role = 'analyst';
    else if (email.includes('borrower')) role = 'borrower';

    const user: User = {
      id: '1',
      name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      role,
      createdAt: new Date(),
      lastLogin: new Date()
    };

    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const handleRegister = (userData: any) => {
    const user: User = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      role: userData.role,
      createdAt: new Date()
    };

    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentPage('dashboard');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const getDashboardComponent = () => {
    if (!currentUser) return <LandingPage />;
    
    switch (currentUser.role) {
      case 'admin':
        return <AdminDashboard />;
      case 'lender':
        return <LenderDashboard />;
      case 'borrower':
        return <BorrowerDashboard />;
      case 'analyst':
        return <AnalystDashboard />;
      default:
        return <LandingPage />;
    }
  };

  if (!isAuthenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route 
            path="/login" 
            element={
              <LoginPage 
                onLogin={handleLogin}
                onNavigateToRegister={() => window.location.href = '/register'}
              />
            } 
          />
          <Route 
            path="/register" 
            element={
              <RegisterPage 
                onRegister={handleRegister}
                onNavigateToLogin={() => window.location.href = '/login'}
              />
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Layout
        user={currentUser!}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      >
        <Routes>
          <Route path="/" element={getDashboardComponent()} />
          <Route path="/dashboard" element={getDashboardComponent()} />
          <Route path="/loans" element={<LoanManagement />} />
          <Route path="/reports" element={<ReportsAnalytics />} />
          <Route path="/profile" element={<ProfileSettings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
