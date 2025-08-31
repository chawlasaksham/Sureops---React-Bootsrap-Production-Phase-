import React, { useEffect, useState } from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaChevronDown, FaChevronUp, FaCircle } from 'react-icons/fa';
import { fetchMenuItems } from '../services/MenuMaintenanceAPI';

const Sidebar = ({ show = true, onClose, collapsed = false, onToggleCollapse }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchMenuItems()
      .then(data => setMenuItems(data))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  if (!show) return null;
  return (
    <aside style={{ minHeight: '100vh', width: collapsed ? 60 : 250, background: '#fff', borderRight: '1px solid #eee', padding: 0, position: 'relative', transition: 'width 0.2s' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', height: 48, borderBottom: '1px solid #eee', padding: '0 8px' }}>
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', zIndex: 2 }}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
          </button>
        )}
        {onClose && !onToggleCollapse && (
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', zIndex: 2 }}
            aria-label="Close sidebar"
          >
            &times;
          </button>
        )}
      </div>
      {!collapsed && (
        <>
          {loading && <div className="text-center my-3">Loading...</div>}
        <Nav className="flex-column px-2 mb-2">
            {menuItems.map((item) => {
              const hasSubMenus = Array.isArray(item.subMenus) && item.subMenus.length > 0;
              const iconName = item.main_menu_icon_name || 'fa-circle';
              // For now, use FaCircle for all icons, or you can map iconName to a real icon
              return (
                <React.Fragment key={item.menuItemId || item.id}>
                  <Nav.Item className="mb-1 d-flex align-items-center px-3 py-2" style={{ fontWeight: 500, fontSize: 16, color: '#444', borderRadius: 8, cursor: hasSubMenus ? 'pointer' : 'default', background: expanded[item.menuItemId] ? '#f1f6fd' : undefined }}>
                    <span style={{ fontSize: 16, marginRight: 12 }}><FaCircle /></span>
                    {hasSubMenus ? (
                      <>
                        <span onClick={() => handleToggle(item.menuItemId)} style={{ flex: 1 }}>{item.menuItemDesc}</span>
                        <span onClick={() => handleToggle(item.menuItemId)} style={{ marginLeft: 8, fontSize: 16 }}>
                          {expanded[item.menuItemId] ? <FaChevronUp /> : <FaChevronDown />}
                        </span>
                      </>
                    ) : (
                      <NavLink to={item.main_menu_action_name || '#'} style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>{item.menuItemDesc}</NavLink>
                    )}
                  </Nav.Item>
                  {hasSubMenus && expanded[item.menuItemId] && (
                    <div style={{ background: '#f9fafe', marginLeft: 32, borderRadius: 6, marginBottom: 4 }}>
                      {item.subMenus.map(sub => (
                        <Nav.Item key={sub.menuItemId || sub.id} className="px-3 py-2" style={{ fontSize: 15, color: '#333', borderRadius: 6 }}>
                          <NavLink to={sub.main_menu_action_name || '#'} style={{ textDecoration: 'none', color: 'inherit' }}>{sub.menuItemDesc}</NavLink>
                        </Nav.Item>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </Nav>
        </>
      )}
      {collapsed && (
        <div className="d-flex flex-column align-items-center mt-4">
          {menuItems.map((item) => (
            <div key={item.menuItemId || item.id} style={{ margin: '18px 0', fontSize: 16 }} title={item.menuItemDesc}><FaCircle /></div>
          ))}
        </div>
      )}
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
};

export default Sidebar;
