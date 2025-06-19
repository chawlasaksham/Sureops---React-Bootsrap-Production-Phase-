import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Sidebar = () => (
  <Nav className="flex-column bg-light p-3" style={{ minHeight: '100vh', minWidth: '200px' }}>
    <Nav.Item>
      <Nav.Link as={Link} to="/MenuMaintenance">Menu Maintenance</Nav.Link>
    </Nav.Item>
  </Nav>
);

export default Sidebar;
