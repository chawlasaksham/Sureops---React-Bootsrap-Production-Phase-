import React from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

const sidebarLinks = [
  { section: 'QUICK ACTIONS', items: [
    { icon: '💬', label: 'New Chat' },
    { icon: '📄', label: 'Upload Document' },
    { icon: '🎤', label: 'Voice Recording' },
  ]},
  { section: '', items: [
    { icon: '📊', label: 'Dashboard', to: '/dashboard' },
    { icon: '📋', label: 'Projects', to: '/projects' },
    { icon: '🛠️', label: 'Menu Maintenance', to: '/MenuMaintenance' },
    { icon: '💬', label: 'Chat Interface', badge: 3 },
    { icon: '📁', label: 'Documents' },
    { icon: '📈', label: 'History' },
    { icon: '🎙️', label: 'Voice Settings' },
    { icon: '🧑', label: 'Profile' },
  ]}
];

const Sidebar = () => (
  <aside style={{ minHeight: '100vh', minWidth: 250, background: '#fff', borderRight: '1px solid #eee', padding: 0 }}>
    {/* Logo */}
    <div className="d-flex align-items-center p-4 pb-3 mb-2" style={{ borderBottom: '1px solid #f0f0f0' }}>
      <div style={{
        width: 40, height: 40, background: '#4285F4', borderRadius: 10, color: '#fff', fontWeight: 700,
        fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 10
      }}>D</div>
      <span style={{ fontWeight: 700, fontSize: 20, color: '#222', letterSpacing: 0.5 }}>CloudnSure</span>
    </div>
    {sidebarLinks.map((section, sIdx) => (
      <React.Fragment key={sIdx}>
        {section.section && (
          <div className="px-4 mt-2 mb-1" style={{ fontSize: 13, color: '#7b7b7b', letterSpacing: 1, fontWeight: 600 }}>
            {section.section}
          </div>
        )}
        <Nav className="flex-column px-2 mb-2">
          {section.items.map((item, idx) => (
            item.to ? (
              <Nav.Item className="mb-1" key={item.label}>
                <Nav.Link
                  as={NavLink}
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    isActive
                      ? 'active-link d-flex align-items-center px-3 py-2 mb-1'
                      : 'd-flex align-items-center px-3 py-2 mb-1'
                  }
                  style={{ fontWeight: 500, borderRadius: 8, fontSize: 16 }}
                >
                  <span style={{ fontSize: 20, marginRight: 12 }}>{item.icon}</span>
                  {item.label}
                  {item.badge && (
                    <span className="badge bg-primary ms-auto" style={{ fontSize: 13, fontWeight: 500 }}>{item.badge}</span>
                  )}
                </Nav.Link>
              </Nav.Item>
            ) : (
              <Nav.Item className="mb-1 d-flex align-items-center px-3 py-2" key={item.label} style={{ fontWeight: 500, fontSize: 16, color: '#444', borderRadius: 8 }}>
                <span style={{ fontSize: 20, marginRight: 12 }}>{item.icon}</span>
                {item.label}
                {item.badge && (
                  <span className="badge bg-primary ms-auto" style={{ fontSize: 13, fontWeight: 500 }}>{item.badge}</span>
                )}
              </Nav.Item>
            )
          ))}
        </Nav>
      </React.Fragment>
    ))}
    <style>{`
      .active-link {
        background: #f1f6fd !important;
        color: #2563eb !important;
        font-weight: 600 !important;
      }
      .active-link svg, .active-link span {
        color: #2563eb !important;
      }
    `}</style>
  </aside>
);

export default Sidebar;
