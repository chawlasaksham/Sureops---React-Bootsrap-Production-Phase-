import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Button, Table, Modal, Form, Dropdown, Pagination, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import ColumnManager from '../components/ColumnManager';
import { getAllAccessTypes, createAccessType, updateAccessType, deleteAccessType } from '../services/accessTypeAPI';

const AccessTypeModal = ({ show, onHide, onSave, initialData }) => {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        typeId: initialData.typeId,
        typeName: initialData.typeName || '',
        description: initialData.description || '',
        isActive: initialData.isActive || false,
      });
    } else {
      setForm({ typeName: '', description: '', isActive: false });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!form.typeName) errs.typeName = 'Type Name is required';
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
        <Modal.Title>{initialData ? 'Update Access Type' : 'Add Access Type'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {initialData && <h2 className="text-danger text-center">{initialData.typeId}</h2>}
          <Form.Group className="mb-3">
            <Form.Label>Type Name<span className="text-danger">*</span></Form.Label>
            <Form.Control name="typeName" value={form.typeName} onChange={handleChange} isInvalid={!!errors.typeName} />
            <Form.Control.Feedback type="invalid">{errors.typeName}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control name="description" value={form.description} onChange={handleChange} />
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

const AccessType = () => {
  const [accessTypes, setAccessTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const columns = [
    { key: 'typeId', label: 'Type ID' },
    { key: 'typeName', label: 'Type Name' },
    { key: 'description', label: 'Description' },
    { key: 'isActive', label: 'Status' },
  ];

  const [visibleColumns, setVisibleColumns] = useState(columns.reduce((acc, col) => ({ ...acc, [col.key]: true }), {}));

  const fetchAccessTypes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      const data = await getAllAccessTypes();
      setAccessTypes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load access types.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAccessTypes();
  }, [fetchAccessTypes]);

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
      await deleteAccessType(itemToDelete.typeId);
      setSuccess('Access Type deleted successfully!');
      setShowConfirm(false);
      setItemToDelete(null);
      fetchAccessTypes();
    } catch (err) {
      setError('Failed to delete Access Type.');
      setShowConfirm(false);
    }
  };

  const handleSave = async (form) => {
    try {
      setSuccess(null);
      setError(null);
      const { typeId, ...dataToSave } = form;

      if (currentItem) {
        await updateAccessType(typeId, dataToSave);
        setSuccess('Access Type updated successfully!');
      } else {
        await createAccessType(dataToSave);
        setSuccess('Access Type created successfully!');
      }
      setShowModal(false);
      fetchAccessTypes();
    } catch (err) {
      setError(currentItem ? 'Failed to update Access Type.' : 'Failed to create Access Type.');
    }
  };

  const handleRecordsPerPageChange = (e) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedData = accessTypes.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(accessTypes.length / recordsPerPage);

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>Access Type</h2></Col>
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
              <tr key={item.typeId}>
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
                {visibleColumns.typeId && <td>{item.typeId}</td>}
                {visibleColumns.typeName && <td>{item.typeName}</td>}
                {visibleColumns.description && <td>{item.description}</td>}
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
              {paginatedData.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, accessTypes.length)} of {accessTypes.length} Records
            </div>
            <Pagination size="sm" className="ms-3 mb-0">
                <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c-1))} disabled={currentPage === 1 || totalPages === 0} />
                <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))} disabled={currentPage === totalPages || totalPages === 0} />
            </Pagination>
          </div>
        </div>
      </>
      )}
      <AccessTypeModal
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
            Are you sure you want to delete the Access Type &quot;{itemToDelete?.typeName}&quot;?
        </Modal.Body>
        <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleConfirmDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AccessType; 