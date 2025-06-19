import React from 'react';
import { Container, Row, Col, Dropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('CurrentUser')) || { name: 'Admin User', email: '', token: '' };
  const initials = user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'AU';

  const handleLogout = () => {
    localStorage.removeItem('CurrentUser');
    navigate('/SignIn');
  };

  return (
    <div style={{ borderBottom: '1px solid #eee', background: '#fff', padding: '0 0 0 0', minHeight: 70 }}>
      <Container fluid>
        <Row className="align-items-center" style={{ minHeight: 70 }}>
          {/* Logo and app name */}
          <Col xs="auto" className="d-flex align-items-center">
            <div style={{
              width: 40, height: 40, background: '#4285F4', borderRadius: 10, color: '#fff', fontWeight: 700,
              fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 10
            }}>D</div>
            <span style={{ fontWeight: 700, fontSize: 20, color: '#222', letterSpacing: 0.5 }}>CloudnSure</span>
          </Col>
          {/* Welcome message and subtitle */}
          <Col className="d-none d-md-block text-center">
            <div style={{ fontWeight: 700, fontSize: 24, color: '#222' }}>Welcome back! <span role="img" aria-label="wave">👋</span></div>
            <div style={{ color: '#7b7b7b', fontSize: 16 }}>Ready to explore your documents with AI assistance</div>
          </Col>
          {/* User and notifications */}
          <Col xs="auto" className="d-flex align-items-center justify-content-end">
            {/* Notification icon */}
            <div className="position-relative me-3" style={{ fontSize: 22, color: '#888', cursor: 'pointer' }}>
              <span role="img" aria-label="notifications">🔒</span>
              <span style={{ position: 'absolute', top: -6, right: -6, background: '#ef4444', color: '#fff', borderRadius: '50%', fontSize: 12, width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>3</span>
            </div>
            {/* User dropdown */}
            <Dropdown align="end">
              <Dropdown.Toggle variant="link" className="p-0 d-flex align-items-center border-0 shadow-none" style={{ textDecoration: 'none' }}>
                <div style={{
                  width: 36, height: 36, background: '#4285F4', borderRadius: '50%', color: '#fff', fontWeight: 700,
                  fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 8
                }}>{initials}</div>
                <span style={{ fontWeight: 500, color: '#222', fontSize: 16 }}>{user.name || 'Admin User'}</span>
                <span style={{ marginLeft: 6, fontSize: 16, color: '#888' }}>▼</span>
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Navbar;
