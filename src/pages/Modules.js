import React, { useState } from 'react';
import { Container, Row, Col, Button, Table, Modal, Form, Dropdown, Pagination } from 'react-bootstrap';
import Sidebar from '../components/Sidebar';
import AppNavbar from '../components/Navbar';
import { FaEdit, FaTrash } from 'react-icons/fa';
import ColumnManager from '../components/ColumnManager';

const initialModules = [
  { id: 1, name: 'test', description: 'test', accessExclusive: 'test' },
  { id: 2, name: 'dashboard', description: 'Main dashboard module', accessExclusive: 'admin' },
  { id: 3, name: 'reporting', description: 'Reporting tools', accessExclusive: 'admin' },
  { id: 4, name: 'user-management', description: 'User control', accessExclusive: 'sysadmin' },
];

const AddModuleModal = ({ show, onHide, onSave }) => {
  const [form, setForm] = useState({ name: '', description: '', accessExclusive: '' });
  const [validated, setValidated] = useState(false);

  const handleSave = (event) => {
    const formElement = event.currentTarget;
    if (formElement.checkValidity() === false) {
        event.preventDefault();
        event.stopPropagation();
    } else {
        onSave({ ...form, id: Date.now() });
        setForm({ name: '', description: '', accessExclusive: '' });
        setValidated(false);
        onHide();
    }
    setValidated(true);
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Add Modules</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form noValidate validated={validated}>
            <Form.Group className="mb-3">
            <Form.Label>Module<span className="text-danger">*</span></Form.Label>
            <Form.Control required type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
             <Form.Control.Feedback type="invalid">Module is required.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control type="text" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-3">
            <Form.Label>Access Exclusive</Form.Label>
            <Form.Control type="text" value={form.accessExclusive} onChange={e => setForm({...form, accessExclusive: e.target.value})} />
            </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-primary" onClick={onHide}>CANCEL</Button>
        <Button variant="primary" onClick={handleSave}>ADD</Button>
      </Modal.Footer>
    </Modal>
  );
};

const EditModuleModal = ({ show, onHide, onSave, item }) => {
  const [form, setForm] = useState({ name: '', description: '', accessExclusive: '' });
  const [validated, setValidated] = useState(false);
  
  React.useEffect(() => {
    if(item) setForm(item);
  }, [item]);

  const handleSave = (event) => {
    const formElement = event.currentTarget;
    if (formElement.checkValidity() === false) {
        event.preventDefault();
        event.stopPropagation();
    } else {
        onSave(form);
        setValidated(false);
        onHide();
    }
    setValidated(true);
  };

  if(!item) return null;

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Update Modules</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h2 className="text-danger text-center">{item.id}</h2>
        <Form noValidate validated={validated}>
            <Form.Group className="mb-3">
            <Form.Label>Module<span className="text-danger">*</span></Form.Label>
            <Form.Control required type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
             <Form.Control.Feedback type="invalid">Module is required.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control type="text" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-3">
            <Form.Label>Access Exclusive</Form.Label>
            <Form.Control type="text" value={form.accessExclusive} onChange={e => setForm({...form, accessExclusive: e.target.value})} />
            </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-primary" onClick={onHide}>CANCEL</Button>
        <Button variant="primary" onClick={handleSave}>UPDATE</Button>
      </Modal.Footer>
    </Modal>
  );
};

const Modules = () => {
  const [modules, setModules] = useState(initialModules);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  const columns = [
      { key: 'name', label: 'Modules'},
      { key: 'description', label: 'Description'},
      { key: 'accessExclusive', label: 'Access Exclusive'},
  ];

  const [visibleColumns, setVisibleColumns] = useState(columns.reduce((acc, col) => ({...acc, [col.key]: true}), {}));

  const handleColumnToggle = (key) => {
      setVisibleColumns(prev => ({...prev, [key]: !prev[key]}));
  }

  const handleSelectAll = (e) => {
      e.preventDefault();
      const allVisible = Object.values(visibleColumns).every(v => v);
      setVisibleColumns(columns.reduce((acc, col) => ({...acc, [col.key]: !allVisible}), {}));
  }

  const handleSave = (newModule) => {
    setModules([...modules, newModule]);
    setShowAddModal(false);
  };

  const handleUpdate = (updatedModule) => {
    setModules(modules.map(m => m.id === updatedModule.id ? updatedModule : m));
    setShowEditModal(false);
  };

  const handleDelete = (id) => {
    setModules(modules.filter(m => m.id !== id));
  }

  const handleEditClick = (item) => {
    setCurrentItem(item);
    setShowEditModal(true);
  }

  const handleRecordsPerPageChange = (e) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1);
  }

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedData = modules.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(modules.length / recordsPerPage);

  return (
    <>
      <AppNavbar />
      <Container fluid>
        <Row>
          <Col xs={12} md={3} lg={2} className="p-0">
            <Sidebar />
          </Col>
          <Col xs={12} md={9} lg={10} className="p-4">
            <Row className="mb-3 align-items-center">
              <Col><h2>Modules</h2></Col>
              <Col className="text-end">
                <Button variant="primary" onClick={() => setShowAddModal(true)}>+ ADD</Button>
              </Col>
            </Row>
            <Table hover responsive bordered style={{ background: '#fff' }}>
              <thead>
                <tr>
                  <th style={{ width: 40 }}><Form.Check type="checkbox" /></th>
                  {columns.map(col => visibleColumns[col.key] && <th key={col.key}>{col.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((mod) => (
                  <tr key={mod.id}>
                    <td className="d-flex align-items-center">
                        <Form.Check type="checkbox" className="me-2"/>
                        <Dropdown align="end">
                            <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none', textDecoration: 'none' }}>
                                <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item onClick={() => handleEditClick(mod)}><FaEdit className="me-2" />Edit</Dropdown.Item>
                                <Dropdown.Item onClick={() => handleDelete(mod.id)}><FaTrash className="me-2" />Delete</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </td>
                    {visibleColumns.name && <td>{mod.name}</td>}
                    {visibleColumns.description && <td>{mod.description}</td>}
                    {visibleColumns.accessExclusive && <td>{mod.accessExclusive}</td>}
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="d-flex justify-content-between align-items-center mt-2">
              <ColumnManager columns={columns} visibleColumns={visibleColumns} onColumnToggle={handleColumnToggle} onSelectAll={handleSelectAll} />
              <div className="d-flex align-items-center">
                <div className="text-muted d-flex align-items-center" style={{ fontSize: 13 }}>
                  Records per page
                  <Form.Select size="sm" className="mx-2" style={{width: 'auto'}} value={recordsPerPage} onChange={handleRecordsPerPageChange}>
                      <option value="10">10</option>
                      <option value="20">20</option>
                      <option value="30">30</option>
                      <option value="40">40</option>
                  </Form.Select>
                  {paginatedData.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, modules.length)} of {modules.length} Records
                </div>
                <Pagination size="sm" className="ms-3 mb-0">
                    <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c-1))} disabled={currentPage === 1 || totalPages === 0} />
                    <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))} disabled={currentPage === totalPages || totalPages === 0} />
                </Pagination>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <AddModuleModal show={showAddModal} onHide={() => setShowAddModal(false)} onSave={handleSave} />
      <EditModuleModal show={showEditModal} onHide={() => setShowEditModal(false)} item={currentItem} onSave={handleUpdate} />
    </>
  );
};

export default Modules; 