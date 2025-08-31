import React, { useState, useEffect, useCallback } from 'react';
import { Row, Col, Button, Table, Modal, Form, Dropdown, Pagination, Spinner, Alert } from 'react-bootstrap';
import ColumnManager from '../components/ColumnManager';
import { getAllApiEntries, createApiEntry, updateApiEntry, deleteApiEntry } from '../services/apiRegistryAPI';

const APIRegistryModal = ({ show, onHide, onSave, initialData }) => {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        id: initialData.id,
        table_name: initialData.table_name || '',
        isActive: initialData.isActive || false,
      });
    } else {
      setForm({ table_name: '', isActive: false });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!form.table_name) errs.table_name = 'Table Name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>{initialData ? 'Update API Entry' : 'Add API Entry'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {initialData && <h2 className="text-danger text-center">{initialData.id}</h2>}
          <Form.Group className="mb-3">
            <Form.Label>Table Name<span className="text-danger">*</span></Form.Label>
            <Form.Control name="table_name" value={form.table_name} onChange={handleChange} isInvalid={!!errors.table_name} />
            <Form.Control.Feedback type="invalid">{errors.table_name}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check type="checkbox" label="Is Active" name="isActive" checked={form.isActive} onChange={handleChange} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-primary" onClick={onHide}>CANCEL</Button>
          <Button type="submit" variant="primary">{initialData ? 'UPDATE' : 'ADD'}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

const APIRegistry = () => {
  const [apiEntries, setApiEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'table_name', label: 'Table Name' },
    { key: 'createdAt', label: 'Created At' },
    { key: 'updatedAt', label: 'Updated At' },
    { key: 'isActive', label: 'Status' },
  ];

  const [visibleColumns, setVisibleColumns] = useState(columns.reduce((acc, col) => ({ ...acc, [col.key]: true }), {}));

  const fetchApiEntries = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      const data = await getAllApiEntries();
      setApiEntries(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load API entries.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApiEntries();
  }, [fetchApiEntries]);

  const handleColumnToggle = (key) => {
    setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  }

  const handleSelectAll = (e) => {
    e.preventDefault();
    const allVisible = Object.values(visibleColumns).every(v => v);
    setVisibleColumns(columns.reduce((acc, col) => ({ ...acc, [col.key]: !allVisible }), {}));
  }

  const handleAdd = () => {
    setCurrentItem(null);
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setCurrentItem(item);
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
      await deleteApiEntry(itemToDelete.id);
      setSuccess('API Entry deleted successfully!');
      setShowConfirm(false);
      setItemToDelete(null);
      fetchApiEntries();
    } catch (err) {
      setError('Failed to delete API Entry.');
      setShowConfirm(false);
    }
  };

  const handleSave = async (form) => {
    try {
      setSuccess(null);
      setError(null);
      const { id, ...dataToSave } = form;

      if (currentItem) {
        await updateApiEntry(id, dataToSave);
        setSuccess('API Entry updated successfully!');
      } else {
        await createApiEntry(dataToSave);
        setSuccess('API Entry created successfully!');
      }
      setShowModal(false);
      fetchApiEntries();
    } catch (err) {
      setError(currentItem ? 'Failed to update API Entry.' : 'Failed to create API Entry.');
    }
  };

  const handleRecordsPerPageChange = (e) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedData = apiEntries.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(apiEntries.length / recordsPerPage);

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>API Registry</h2></Col>
        <Col className="text-end">
          <Button variant="outline-primary" className="me-2">EXPORT</Button>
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
              <th style={{ width: 60 }}></th>
              {columns.map(col => visibleColumns[col.key] && <th key={col.key}>{col.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id}>
                <td>
                  <Dropdown align="end">
                    <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                      <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span>
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item onClick={() => handleEdit(item)}>Edit</Dropdown.Item>
                      <Dropdown.Item onClick={() => handleDelete(item)} className="text-danger">Delete</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </td>
                {visibleColumns.id && <td>{item.id}</td>}
                {visibleColumns.table_name && <td>{item.table_name}</td>}
                {visibleColumns.createdAt && <td>{new Date(item.createdAt).toLocaleString()}</td>}
                {visibleColumns.updatedAt && <td>{new Date(item.updatedAt).toLocaleString()}</td>}
                {visibleColumns.isActive && <td>
                  <span style={{
                    color: item.isActive ? 'green' : 'red',
                    backgroundColor: item.isActive ? '#d4f7d4' : '#f7d4d4',
                    padding: '4px 8px',
                    borderRadius: '4px',
                  }}>
                    {item.isActive ? 'Active' : 'Inactive'}
                  </span>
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
              {paginatedData.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, apiEntries.length)} of {apiEntries.length} Records
            </div>
            <Pagination size="sm" className="ms-3 mb-0">
                <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c-1))} disabled={currentPage === 1 || totalPages === 0} />
                <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))} disabled={currentPage === totalPages || totalPages === 0} />
            </Pagination>
          </div>
        </div>
      </>
      )}
      <APIRegistryModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onSave={handleSave}
        initialData={currentItem}
      />
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
        <Modal.Header closeButton>
            <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            Are you sure you want to delete the API Entry &quot;{itemToDelete?.table_name}&quot;?
        </Modal.Body>
        <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleConfirmDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default APIRegistry; 