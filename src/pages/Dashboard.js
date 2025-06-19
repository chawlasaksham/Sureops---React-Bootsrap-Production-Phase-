import React from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, ListGroup } from 'react-bootstrap';
import Sidebar from '../components/Sidebar';
import AppNavbar from '../components/Navbar';

const quickStats = [
  { label: 'Total Documents', value: 47 },
  { label: 'Conversations', value: 23 },
  { label: 'Response Time', value: '2.3s' },
  { label: 'Success Rate', value: '98.5%' },
];

const recentActivity = [
  { icon: '📄', text: 'Uploaded Financial Report', detail: 'Q1_Financial_Report.pdf', time: '1hr ago' },
  { icon: '💬', text: 'Started new conversation', detail: 'Research Paper Discussion', time: '1hr ago' },
];

const Dashboard = () => (
  <>
    <AppNavbar />
    <Container fluid>
      <Row>
        <Col xs={12} md={3} lg={2} className="p-0">
          <Sidebar />
        </Col>
        <Col xs={12} md={9} lg={10} className="p-4">
          <h2 className="fw-bold mb-3">Welcome back! <span role="img" aria-label="wave">👋</span></h2>
          <p className="text-muted mb-4">Ready to explore your documents with AI assistance</p>
          <Row>
            <Col md={8}>
              <Card className="mb-4">
                <Card.Body>
                  <h5>Upload Documents</h5>
                  <div className="border border-2 border-dashed rounded p-4 text-center mb-3" style={{ minHeight: 180 }}>
                    <div className="mb-2" style={{ fontSize: 32 }}>⬆️</div>
                    <div>Drop your documents here<br />or click to browse your files</div>
                    <Button className="mt-3">Choose Files</Button>
                    <div className="text-muted mt-2" style={{ fontSize: 12 }}>
                      Supported formats: PDF, DOC, TXT, DOCX, CSV, XLSX
                    </div>
                  </div>
                </Card.Body>
              </Card>
              <Row className="mb-4">
                <Col md={6} className="mb-3 mb-md-0">
                  <Card>
                    <Card.Body className="d-flex align-items-center">
                      <div className="me-3" style={{ fontSize: 24 }}>💬</div>
                      <div>
                        <div className="fw-bold">Start New Chat</div>
                        <div className="text-muted" style={{ fontSize: 13 }}>Begin AI conversation</div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={6}>
                  <Card>
                    <Card.Body className="d-flex align-items-center">
                      <div className="me-3" style={{ fontSize: 24 }}>📄</div>
                      <div>
                        <div className="fw-bold">Upload Documents</div>
                        <div className="text-muted" style={{ fontSize: 13 }}>Add new files</div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
              <Row>
                <Col md={6} className="mb-3 mb-md-0">
                  <Card>
                    <Card.Body className="d-flex align-items-center">
                      <div className="me-3" style={{ fontSize: 24 }}>📜</div>
                      <div>
                        <div className="fw-bold">View History</div>
                        <div className="text-muted" style={{ fontSize: 13 }}>Past conversations</div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
              <Card className="mt-4">
                <Card.Body>
                  <h5>Recent Activity</h5>
                  <ListGroup variant="flush">
                    {recentActivity.map((a, idx) => (
                      <ListGroup.Item key={idx} className="d-flex align-items-center">
                        <span style={{ fontSize: 20, marginRight: 12 }}>{a.icon}</span>
                        <div>
                          <div className="fw-bold">{a.text}</div>
                          <div className="text-muted" style={{ fontSize: 13 }}>{a.detail} <span className="ms-2">{a.time}</span></div>
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="mb-4">
                <Card.Body>
                  <h5>Quick Stats</h5>
                  <ul className="list-unstyled mb-0">
                    {quickStats.map((stat, idx) => (
                      <li key={idx} className="mb-2 d-flex justify-content-between align-items-center">
                        <span>{stat.label}</span>
                        <span className={stat.label === 'Success Rate' ? 'text-success fw-bold' : 'fw-bold'}>{stat.value}</span>
                      </li>
                    ))}
                  </ul>
                </Card.Body>
              </Card>
              <Card>
                <Card.Body>
                  <h5>AI Assistant</h5>
                  <div className="mb-2"><Badge bg="success">Online &amp; Ready</Badge></div>
                  <div className="text-muted" style={{ fontSize: 13 }}>
                    Response time: 2-4s<br />Model Version: GPT-4 Turbo
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  </>
);

export default Dashboard;
