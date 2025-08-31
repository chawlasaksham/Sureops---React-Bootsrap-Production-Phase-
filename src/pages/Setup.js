import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaCog, FaUsers, FaUserShield, FaList, FaKey, FaCogs, FaRegListAlt, FaFileAlt, FaPlug } from 'react-icons/fa';

const setupItems = [
  { path: '/usermaintenance', title: 'User Maintence', description: 'User Maintence', icon: <FaUsers size={24} /> },
  { path: '/usergroupmaintenance', title: 'User Group Maintance', description: 'User Group Maintence', icon: <FaUserShield size={24} /> },
  { path: '/menumaintenance', title: 'Menu Maintance', description: 'Menu Maintence', icon: <FaList size={24} /> },
  { path: '/menuaccesscontrol', title: 'Menu Access Control', description: 'Menu Access Control', icon: <FaKey size={24} /> },
  { path: '/system-parameter', title: 'System Parameters', description: 'System Parameters', icon: <FaCogs size={24} /> },
  { path: '/access-type', title: 'Access Type', description: 'Access Type', icon: <FaRegListAlt size={24} /> },
  { path: '/sequencegenerator', title: 'Document Sequence', description: 'Document Sequence', icon: <FaFileAlt size={24} /> },
  { path: '/report', title: 'Reports', description: 'Reports Description', icon: <FaFileAlt size={24} /> },
  { path: '/api-registry', title: 'API Registry', description: 'Manage and configure API endpoints and integrations.', icon: <FaPlug size={24} /> }
];

const SetupCard = ({ item }) => (
  <Col md={4} lg={3} className="mb-4">
    <Link to={item.path} style={{ textDecoration: 'none' }}>
      <Card className="h-100 shadow-sm">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <FaCog size={24} className="text-muted" />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'green' }}></div>
          </div>
          <Card.Title className="mt-4">{item.title}</Card.Title>
          <Card.Text className="text-muted">{item.description}</Card.Text>
        </Card.Body>
      </Card>
    </Link>
  </Col>
);

const Setup = () => {
  return (
    <>
      <h2 className="mb-4">Setup Tools</h2>
      <Row>
        {setupItems.map(item => <SetupCard key={item.title} item={item} />)}
      </Row>
    </>
  );
};

export default Setup; 