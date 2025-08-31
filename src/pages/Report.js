import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Button, Table, Dropdown, Form, Modal, Pagination, Spinner, Alert } from 'react-bootstrap';
import ColumnManager from '../components/ColumnManager';
import { useNavigate } from 'react-router-dom';
import { fetchAllReports } from '../services/reportRunnerAPI'; // Re-use from runner
import { addSQLReport, updateSQLReport, deleteSQLReport } from '../services/reportBuilderAPI';

const initialReports = [
  { id: 1, name: 'test', description: 'test', active: true, folder: '', },
];

const columns = [
  { key: 'goto', label: 'Go To' },
  { key: 'name', label: 'Report Name' },
  { key: 'description', label: 'Report Description' },
  { key: 'active', label: 'Active' },
  { key: 'folder', label: 'Folder Name' },
  { key: 'action', label: 'Action' },
];

const ReportFormModal = ({ show, onHide, onSave, initialData }) => {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
        setForm({
            id: initialData.id,
            reportName: initialData.reportName || '',
            description: initialData.description || '',
            active: initialData.active || false,
        });
    } else {
        setForm({ reportName: '', description: '', active: false });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!form.reportName) errs.reportName = 'Report Name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };
  
  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  };
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{initialData ? 'Edit Report' : 'Create New Report'}</Modal.Title>
        {initialData && <Button variant="outline-secondary" size="sm" className="ms-3">Add Mode</Button>}
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control name="reportName" value={form.reportName} onChange={handleChange} placeholder="Enter name" isInvalid={!!errors.reportName} />
                <Form.Control.Feedback type="invalid">{errors.reportName}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control name="description" value={form.description} onChange={handleChange} placeholder="Enter Description" as="textarea" />
              </Form.Group>
            </Col>
            <Col md={6} className="d-flex align-items-center">
              <Form.Group className="mb-3">
                <Form.Label>Active</Form.Label>
                <Form.Check type="switch" name="active" checked={form.active} onChange={handleChange} />
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-primary" onClick={onHide}>CANCEL</Button>
          <Button type="submit" variant="primary">SUBMIT</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

const SQLWorksheetModal = ({ show, onHide }) => {
  const [tab, setTab] = useState('Tab1');
  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>SQL Worksheet- connection name <Button size="sm" variant="outline-secondary" className="ms-2">switch</Button> <Button size="sm" variant="outline-secondary" className="ms-2">Add New</Button></Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="d-flex align-items-center mb-3">
          <Button variant={tab === 'Tab1' ? 'link' : 'light'} onClick={() => setTab('Tab1')} style={{ borderBottom: tab === 'Tab1' ? '2px solid #1976d2' : 'none' }}>Tab1</Button>
          <Button variant={tab === 'Tab2' ? 'link' : 'light'} onClick={() => setTab('Tab2')} style={{ borderBottom: tab === 'Tab2' ? '2px solid #1976d2' : 'none' }}>Tab2</Button>
          <Button variant="outline-primary" size="sm" className="ms-auto">+ NEW TAB</Button>
          <Button variant="outline-danger" size="sm" className="ms-2">🗑 TAB1</Button>
        </div>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Table List</Form.Label>
              <div className="d-flex">
                <Form.Select className="me-2"><option></option></Form.Select>
                <Button variant="primary">⏩</Button>
              </div>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Column List</Form.Label>
              <div className="d-flex">
                <Form.Select className="me-2"><option></option></Form.Select>
                <Button variant="primary">⏩</Button>
              </div>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Condition List</Form.Label>
              <div className="d-flex">
                <Form.Select className="me-2"><option></option></Form.Select>
                <Button variant="primary">🔍</Button>
              </div>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Select Parameter List</Form.Label>
              <div className="d-flex">
                <Form.Select className="me-2"><option></option></Form.Select>
                <Button variant="primary">⏩</Button>
              </div>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Data Parameters Required</Form.Label>
              <Form.Select><option></option></Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Folder Name</Form.Label>
              <Form.Select><option></option></Form.Select>
            </Form.Group>
            <div className="mb-3">
              <Button size="sm" variant="outline-secondary" className="me-2">Select Query</Button>
              <Button size="sm" variant="outline-secondary">save Query</Button>
            </div>
            <Form.Group className="mb-3">
              <Form.Label>Enter Query here</Form.Label>
              <Form.Control as="textarea" rows={4} />
            </Form.Group>
          </Col>
        </Row>
        <div className="mt-3">
          <h5>Response</h5>
          <div style={{ border: '1px solid #ccc', minHeight: 40, borderRadius: 4, padding: 8 }}></div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary">SAVE REPORT</Button>
        <Button variant="primary">RUN</Button>
      </Modal.Footer>
    </Modal>
  );
};

const Report = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [showSQL, setShowSQL] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [visibleColumns, setVisibleColumns] = useState(columns.reduce((acc, col) => ({...acc, [col.key]: true}), {}));
  const navigate = useNavigate();

  const fetchReportsCallback = useCallback(async () => {
    try {
        setLoading(true);
        setError(null);
        const data = await fetchAllReports();
        const sqlReports = Array.isArray(data) ? data.filter(r => r.isSql) : [];
        setReports(sqlReports);
    } catch(err) {
        setError('Failed to load reports.');
    } finally {
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReportsCallback();
  }, [fetchReportsCallback]);

  const handleColumnToggle = (key) => {
    setVisibleColumns(prev => ({...prev, [key]: !prev[key]}));
  };
  const handleSelectAll = (e) => {
    e.preventDefault();
    const allVisible = Object.values(visibleColumns).every(v => v);
    setVisibleColumns(columns.reduce((acc, col) => ({...acc, [col.key]: !allVisible}), {}));
  };
  const handleAdd = () => {
    setEditItem(null);
    setShowModal(true);
  };
  const handleEdit = item => {
    setEditItem(item);
    setShowModal(true);
  };
  const handleDelete = (item) => {
    setItemToDelete(item);
    setShowConfirm(true);
  };
  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    try {
        setSuccess(null);
        setError(null);
        await deleteSQLReport(itemToDelete.id);
        setSuccess('Report deleted successfully!');
        setShowConfirm(false);
        setItemToDelete(null);
        fetchReportsCallback();
    } catch (err) {
        setError('Failed to delete report.');
        setShowConfirm(false);
    }
  };
  const handleSave = async (form) => {
    try {
        setSuccess(null);
        setError(null);
        const dataToSave = { ...form, isSql: true };

        if (editItem) {
          await updateSQLReport(editItem.id, dataToSave);
          setSuccess('Report updated successfully!');
        } else {
          await addSQLReport(dataToSave);
          setSuccess('Report created successfully!');
        }
        setShowModal(false);
        fetchReportsCallback();
    } catch(err) {
        setError(editItem ? 'Failed to update report.' : 'Failed to create report.');
    }
  };
  const handleRecordsPerPageChange = (e) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedData = reports.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(reports.length / recordsPerPage);

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>Report Builder (SQL)</h2></Col>
        <Col className="text-end">
          <Button variant="outline-primary" className="me-2" onClick={() => navigate('/reportrunner')}>REPORT RUNNER</Button>
          <Button variant="primary" onClick={handleAdd}>+ ADD</Button>
        </Col>
      </Row>

      {error && <Alert variant="danger" onClose={() => setError(null)} dismissible>{error}</Alert>}
      {success && <Alert variant="success" onClose={() => setSuccess(null)} dismissible>{success}</Alert>}

      {loading ? (
        <div className="text-center"><Spinner animation="border" /></div>
      ) : (
      <>
      <Table hover responsive bordered style={{ background: '#fff' }}>
        <thead>
          <tr>
            {columns.map(col => visibleColumns[col.key] && <th key={col.key}>{col.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map(item => (
            <tr key={item.id}>
              {visibleColumns.goto && <td><Button size="sm" variant="primary" onClick={() => setShowSQL(true)}>SET UP</Button></td>}
              {visibleColumns.name && <td>{item.reportName}</td>}
              {visibleColumns.description && <td>{item.description}</td>}
              {visibleColumns.active && <td>{item.active ? 'Yes' : 'No'}</td>}
              {visibleColumns.folder && <td>{item.folder}</td>}
              {visibleColumns.action &&
                <td>
                  <Dropdown align="end">
                    <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                      <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span>
                    </Dropdown.Toggle>
                    <Dropdown.Menu strategy="fixed">
                      <Dropdown.Item onClick={() => handleEdit(item)}>Edit</Dropdown.Item>
                      <Dropdown.Item onClick={() => handleDelete(item)} className="text-danger">Delete</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </td>
              }
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="d-flex justify-content-between align-items-center mt-2">
        <ColumnManager columns={columns} visibleColumns={visibleColumns} onColumnToggle={handleColumnToggle} onSelectAll={handleSelectAll} />
        <div className="d-flex align-items-center">
          <div className="text-muted d-flex align-items-center" style={{ fontSize: 13 }}>
            Users per page
            <Form.Select size="sm" className="mx-2" style={{width: 'auto'}} value={recordsPerPage} onChange={handleRecordsPerPageChange}>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="30">30</option>
              <option value="40">40</option>
            </Form.Select>
            {paginatedData.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, reports.length)} of {reports.length} Records
          </div>
          <Pagination size="sm" className="ms-3 mb-0">
            <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c-1))} disabled={currentPage === 1 || totalPages === 0} />
            <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))} disabled={currentPage === totalPages || totalPages === 0} />
          </Pagination>
        </div>
      </div>
      </>
      )}

      <ReportFormModal 
        show={showModal} 
        onHide={() => setShowModal(false)} 
        onSave={handleSave}
        initialData={editItem}
      />
      <SQLWorksheetModal show={showSQL} onHide={() => setShowSQL(false)} />
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
        <Modal.Header closeButton>
            <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            Are you sure you want to delete the report &quot;{itemToDelete?.reportName}&quot;?
        </Modal.Body>
        <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleConfirmDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Report; 