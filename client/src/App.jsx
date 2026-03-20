import React, { useState } from 'react';
import { getAnalytics } from './utils/api';
import Onboarding from './components/Onboarding';
import RiskAssessment from './components/RiskAssessment';
import PolicyManagement from './components/PolicyManagement';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showOnboarding, setShowOnboarding] = useState(false);

  const handleOnboardingComplete = (userData) => {
    console.log('Onboarding completed:', userData);
    setShowOnboarding(false);
    setCurrentPage('dashboard');
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard':
        return <RiskAssessment />;
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'admin':
        return <PolicyManagement />;
      default:
        return <div className="p-6"><h1 className="text-2xl font-bold text-white">Dashboard</h1></div>;
    }
  };

  return (
    <div className="min-h-screen">
      <nav className="bg-dark-800 border-b border-dark-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-white font-display">GigShield</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setCurrentPage('dashboard')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'dashboard' ? 'bg-brand-500 text-white' : 'text-gray-300 hover:bg-dark-700'}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => setCurrentPage('onboarding')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'onboarding' ? 'bg-brand-500 text-white' : 'text-gray-300 hover:bg-dark-700'}`}
              >
                Onboarding
              </button>
              <button 
                onClick={() => setCurrentPage('admin')}
                className={`px-3 py-2 rounded-md text-sm font-medium ${currentPage === 'admin' ? 'bg-brand-500 text-white' : 'text-gray-300 hover:bg-dark-700'}`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;