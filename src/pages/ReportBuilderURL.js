import React, { useState, useEffect, useCallback } from 'react';
import { Row, Col, Button, Table, Dropdown, Form, Modal, Pagination, Spinner, Alert } from 'react-bootstrap';
import ColumnManager from '../components/ColumnManager';
import { useNavigate } from 'react-router-dom';
import { fetchAllReports } from '../services/reportRunnerAPI';
import { addSQLReport, updateSQLReport, deleteSQLReport } from '../services/reportBuilderAPI';

const initialReports = [
  { id: 1, name: 'test', description: 'test', active: true },
];

const columns = [
  { key: 'goto', label: 'Go To' },
  { key: 'name', label: 'Report Name' },
  { key: 'description', label: 'Report Description' },
  { key: 'active', label: 'Active' },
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
                <Form.Label>Report Name</Form.Label>
                <Form.Control name="reportName" value={form.reportName} onChange={handleChange} placeholder="Report Name" isInvalid={!!errors.reportName} />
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

const SetupModal = ({ show, onHide }) => (
  <Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title>Report Set Up</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <Form.Group>
        <Form.Label>Get URL</Form.Label>
        <Form.Control placeholder="Enter Url" />
      </Form.Group>
      <Form.Group className="mt-3">
        <Form.Label>List</Form.Label>
        <Form.Select>
          <option>Choose from list</option>
        </Form.Select>
      </Form.Group>
      <Form.Group className="mt-3">
        <Form.Label>Include Date filter</Form.Label>
        <Form.Check type="switch" />
      </Form.Group>
      <Form.Group className="mt-3">
        <Form.Label>Standard Parameters</Form.Label>
        <Form.Select>
          <option></option>
        </Form.Select>
      </Form.Group>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="outline-primary" onClick={onHide}>BACK</Button>
      <Button variant="primary">UPDATE</Button>
    </Modal.Footer>
  </Modal>
);

const ReportBuilderURL = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [showSetup, setShowSetup] = useState(false);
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
        const urlReports = Array.isArray(data) ? data.filter(r => !r.isSql) : [];
        setReports(urlReports);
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
        const dataToSave = { ...form, isSql: false };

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
        <Col><h2>Report Builder (URL)</h2></Col>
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
            {visibleColumns.goto && <th>Go To</th>}
            {visibleColumns.name && <th>Report Name</th>}
            {visibleColumns.description && <th>Report Description</th>}
            {visibleColumns.active && <th>Active</th>}
            {visibleColumns.action && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map(item => (
            <tr key={item.id}>
              {visibleColumns.goto && <td><Button size="sm" onClick={() => setShowSetup(true)}>SET UP</Button></td>}
              {visibleColumns.name && <td>{item.reportName}</td>}
              {visibleColumns.description && <td>{item.description}</td>}
              {visibleColumns.active && <td>{item.active ? 'Yes' : 'No'}</td>}
              {visibleColumns.action && <td>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                    <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu strategy="fixed">
                    <Dropdown.Item onClick={() => handleEdit(item)}>Edit</Dropdown.Item>
                    <Dropdown.Item onClick={() => handleDelete(item)} className="text-danger">Delete</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </td>}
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
      <SetupModal show={showSetup} onHide={() => setShowSetup(false)} />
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

export default ReportBuilderURL; 