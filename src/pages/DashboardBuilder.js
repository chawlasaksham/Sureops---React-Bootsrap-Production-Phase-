import React, { useState } from 'react';
import { Row, Col, Button, Table, Dropdown, Form, Pagination, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const initialDashboards = [
  { id: 1, name: 'test', description: 'test', securityProfile: 'test', addToHome: true },
];

const DashboardBuilder = () => {
  const [dashboards, setDashboards] = useState(initialDashboards);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', securityProfile: '', addToHome: false });
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const handleAdd = () => {
    setForm({ name: '', description: '', securityProfile: '', addToHome: false });
    setEditId(null);
    setShowModal(true);
  };

  const handleEdit = (dashboard) => {
    setForm({
      name: dashboard.name,
      description: dashboard.description,
      securityProfile: dashboard.securityProfile,
      addToHome: dashboard.addToHome,
    });
    setEditId(dashboard.id);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    setDashboards(dashboards.filter(d => d.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setDashboards(dashboards.map(d => d.id === editId ? { ...d, ...form } : d));
    } else {
      setDashboards([...dashboards, { ...form, id: dashboards.length ? Math.max(...dashboards.map(d => d.id)) + 1 : 1 }]);
    }
    setShowModal(false);
    setEditId(null);
  };

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>Dashboard Builder</h2></Col>
        <Col className="text-end">
          <Button className="me-2" onClick={() => navigate('/dashboardrunner')}>DASHBOARD RUNNER</Button>
          <Button onClick={handleAdd}>+ ADD</Button>
        </Col>
      </Row>
      <Table hover responsive bordered style={{ background: '#fff' }}>
        <thead>
          <tr>
            <th>Go To</th>
            <th>Dashboard Name</th>
            <th>Description</th>
            <th>Security Profile</th>
            <th>Add to home</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {dashboards.map(d => (
            <tr key={d.id}>
              <td><Button size="sm" variant="primary">SET UP</Button></td>
              <td>{d.name}</td>
              <td>{d.description}</td>
              <td>{d.securityProfile}</td>
              <td>{d.addToHome ? 'true' : 'false'}</td>
              <td>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                    <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => handleEdit(d)}>Edit</Dropdown.Item>
                    <Dropdown.Item onClick={() => handleDelete(d.id)}>Delete</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Button variant="outline-secondary" className="mb-3">Manage Columns</Button>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? 'Edit Dashboard' : 'Add Dashboard'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Dashboard Name</Form.Label>
              <Form.Control value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Security Profile</Form.Label>
              <Form.Control value={form.securityProfile} onChange={e => setForm({ ...form, securityProfile: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Check type="switch" label="Add to Dashboard" checked={form.addToHome} onChange={e => setForm({ ...form, addToHome: e.target.checked })} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>BACK</Button>
            <Button type="submit" variant="primary">SUBMIT</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
};

export default DashboardBuilder; 