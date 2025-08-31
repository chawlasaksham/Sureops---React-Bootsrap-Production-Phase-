import React, { useState } from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const initialDashboards = [
  { id: 1, name: 'test', description: 'test', updated: '2025-06-20', updatedLabel: 'Just now' },
];

const DashboardRunner = () => {
  const [dashboards] = useState(initialDashboards);
  const navigate = useNavigate();

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>All Dashboard</h2></Col>
        <Col className="text-end">
          <Button onClick={() => navigate('/dashboardbuilder')}>+ DASHBOARD BUILDER</Button>
        </Col>
      </Row>
      <Row>
        {dashboards.map(d => (
          <Col md={4} lg={3} className="mb-4" key={d.id}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <div style={{ fontSize: 28, marginBottom: 8 }}><i className="bi bi-grid" /></div>
                <Card.Title>{d.name}</Card.Title>
                <Card.Text className="text-muted">{d.description}</Card.Text>
              </Card.Body>
              <Card.Footer className="d-flex align-items-center justify-content-between">
                <span style={{ fontSize: 13, color: '#1976d2', fontWeight: 600 }}>LAST UPDATED ON: {d.updated.toUpperCase()}</span>
                <span><Button size="sm" variant="outline-secondary">{d.updatedLabel}</Button></span>
                <Button size="sm" variant="primary" className="ms-2" onClick={() => navigate('/dashboardbuilder')}>SET UP</Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default DashboardRunner; 