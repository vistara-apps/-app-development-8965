import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Filings from './pages/Filings';
import Regulations from './pages/Regulations';
import Onboarding from './pages/Onboarding';
import { AppProvider } from './context/AppContext';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        {!user ? (
          <Onboarding onComplete={setUser} />
        ) : (
          <div className="flex h-screen">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col">
              <Header onMenuClick={() => setSidebarOpen(true)} user={user} />
              <main className="flex-1 overflow-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/filings" element={<Filings />} />
                  <Route path="/regulations" element={<Regulations />} />
                </Routes>
              </main>
            </div>
          </div>
        )}
      </div>
    </AppProvider>
  );
}

export default App;