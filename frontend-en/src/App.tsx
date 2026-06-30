import { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { AbilityPage } from './pages/AbilityPage';
import { ProfilePage } from './pages/ProfilePage';
import { JobDetailPage } from './pages/JobDetailPage';
import { Layout } from './components/Layout';

function App() {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/job/')) {
      setCurrentPage(path);
    } else if (path === '/ability') {
      setCurrentPage('ability');
    } else if (path === '/profile') {
      setCurrentPage('profile');
    } else {
      setCurrentPage('home');
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    if (page.startsWith('job/')) {
      window.history.pushState({}, '', page);
    } else {
      window.history.pushState({}, '', `/${page}`);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage onNavigate={handleNavigate} />;
  }

  const renderPage = () => {
    if (currentPage.startsWith('job/')) {
      const jobId = currentPage.split('/')[1];
      return <JobDetailPage jobId={jobId} onNavigate={handleNavigate} />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'ability':
        return <AbilityPage onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfilePage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  const activeTab = currentPage.startsWith('job/') ? 'home' : currentPage;

  return (
    <Layout activeTab={activeTab} onTabChange={handleNavigate}>
      {renderPage()}
    </Layout>
  );
}

export default App;