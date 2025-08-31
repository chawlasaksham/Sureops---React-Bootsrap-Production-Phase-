import React, { useState } from 'react';
import AppNavbar from './Navbar';
import Sidebar from './Sidebar';

const MainLayout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSidebarToggle = () => {
    setSidebarCollapsed(prev => !prev);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <AppNavbar />
      <div style={{ display: 'flex', flex: '1 1 auto', overflow: 'hidden' }}>
        <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={handleSidebarToggle} />
        <main style={{ flex: '1 1 auto', padding: '1.5rem', overflowY: 'auto', background: '#f8f9fa' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout; 