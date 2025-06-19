import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Table, Badge, InputGroup } from 'react-bootstrap';
import Sidebar from '../components/Sidebar';
import AppNavbar from '../components/Navbar';

const sampleProjects = [
  { number: '#20256204-123', name: 'Opening Session 4', due: '07/05/2023', lead: 'Maria Houselight', leadColor: 'yellow', location: 'London, UK', status: 'In Progress' },
  { number: '#20364312-987', name: 'Park Residence', due: '26/10/2023', lead: 'Duong Hai', leadColor: 'brown', location: 'New York, USA', status: 'In Progress' },
  { number: '#20352763-314', name: 'CP - Coco Palms', due: '16/08/2023', lead: 'Theresa Murphy', leadColor: 'brown', location: 'Miami, USA', status: 'Draft' },
  { number: '#20335162-921', name: 'MA - Mapletree Arc', due: '28/10/2023', lead: 'Melissa Morris', leadColor: 'black', location: 'Seattle, USA', status: 'Completed' },
  { number: '#20251123-812', name: 'Suites at Orchard', due: '18/09/2012', lead: 'Ba Eun An', leadColor: 'brown', location: 'Paris, FR', status: 'In Progress' },
  { number: '#20356567-019', name: 'YG - Yunnan Gardens', due: '16/08/2023', lead: 'Marie Smith', leadColor: 'yellow', location: 'San Jose, CR', status: 'On Hold' },
  { number: '#20362387-331', name: 'TC - The Casablanca', due: '16/09/2023', lead: 'Gabriel Mitchell', leadColor: 'blue', location: 'Ho Chi Minh, VT', status: 'In Progress' },
  { number: '#20352373-391', name: 'OP - One Peninsula', due: '16/08/2022', lead: 'Anna Johnson', leadColor: 'blue', location: 'Den Haag, NL', status: 'Completed' },
];

const statusColors = {
  'In Progress': 'success',
  'On Hold': 'warning',
  'Draft': 'secondary',
  'Completed': 'primary',
};

const summary = [
  { label: 'In Progress', value: 4, color: 'success', change: '+4' },
  { label: 'On Hold', value: 1, color: 'warning', change: '-3' },
  { label: 'Drafts', value: 1, color: 'secondary' },
  { label: 'Completed', value: 2, color: 'primary', change: '+21' },
  { label: 'All', value: 8, color: 'info' },
];

const Projects = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All status');

  const filtered = sampleProjects.filter(p => {
    const matchesSearch =
      p.number.toLowerCase().includes(search.toLowerCase()) ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.lead.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All status' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <AppNavbar />
      <Container fluid>
        <Row>
          <Col xs={12} md={3} lg={2} className="p-0">
            <Sidebar />
          </Col>
          <Col xs={12} md={9} lg={10} className="p-4">
            <h2 className="fw-bold mb-4">Projects</h2>
            <Row className="mb-4">
              {summary.map((s, idx) => (
                <Col key={idx} xs={6} md={2} className="mb-2">
                  <Card className={`text-center border-${s.color}`}
                        style={{ background: s.color === 'info' ? '#e7f1fa' : undefined }}>
                    <Card.Body>
                      <div className={`fw-bold ${s.color === 'info' ? 'text-info' : ''}`} style={{ fontSize: 22 }}>{s.value}</div>
                      <div className="text-muted" style={{ fontSize: 13 }}>{s.label}</div>
                      {s.change && <div className={`text-${s.color} mt-1`} style={{ fontSize: 12 }}>{s.change}</div>}
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
            <Card className="mb-4">
              <Card.Body>
                <Row className="align-items-center mb-3">
                  <Col md={4}>
                    <InputGroup>
                      <Form.Control
                        type="text"
                        placeholder="Search"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                      />
                    </InputGroup>
                  </Col>
                  <Col md={3}>
                    <Form.Select
                      value={statusFilter}
                      onChange={e => setStatusFilter(e.target.value)}
                    >
                      <option>All status</option>
                      <option>In Progress</option>
                      <option>On Hold</option>
                      <option>Completed</option>
                      <option>Draft</option>
                    </Form.Select>
                  </Col>
                  <Col md={2}>
                    <Button className="w-100" onClick={() => setSearch('')}>Search</Button>
                  </Col>
                  <Col md={3} className="text-end">
                    <Button variant="primary">Create New</Button>
                  </Col>
                </Row>
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Project Number</th>
                      <th>Name</th>
                      <th>Due Date</th>
                      <th>Lead</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p, idx) => (
                      <tr key={idx}>
                        <td><a href="#" className="text-primary fw-bold text-decoration-none">{p.number}</a></td>
                        <td>{p.name}</td>
                        <td>{p.due}</td>
                        <td><span className="me-2" style={{ display: 'inline-block', width: 16, height: 16, borderRadius: '50%', background: p.leadColor, verticalAlign: 'middle' }}></span>{p.lead}</td>
                        <td>{p.location}</td>
                        <td><Badge bg={statusColors[p.status] || 'secondary'}>{p.status}</Badge></td>
                        <td><Button variant="link" size="sm">View Details</Button></td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div className="text-muted" style={{ fontSize: 13 }}>1 to {filtered.length} of {sampleProjects.length} projects</div>
                  <div>
                    <Button size="sm" variant="outline-secondary" className="me-1">1</Button>
                    <Button size="sm" variant="outline-secondary" className="me-1">2</Button>
                    <Button size="sm" variant="outline-secondary">3</Button>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Projects;
