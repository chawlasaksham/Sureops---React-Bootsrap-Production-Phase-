import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Button, Table, Dropdown, Form, Modal, Pagination, Spinner, Alert } from 'react-bootstrap';
import ColumnManager from '../components/ColumnManager';
import { getAllSequences, createSequence, updateSequence, deleteSequence } from '../services/sequenceGeneratorAPI';

const SequenceFormModal = ({ show, onHide, onSave, initialData }) => {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Map API data structure to form state
    const formData = initialData ? {
        id: initialData.id,
        name: initialData.sequence_name || '',
        sequenceCode: initialData.sequence_code || '',
        prefix: initialData.prefix || '',
        suffix: initialData.suffix || '',
        separator: initialData.seperator || '', // Note: API has 'seperator'
        startingNo: initialData.starting_no || '',
        currentNo: initialData.current_no || '',
        demonstration: initialData.demonstration || ''
    } : { name: '', sequenceCode: '', prefix: '', suffix: '', separator: '', startingNo: '' };
    setForm(formData);
  }, [initialData, show]);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Name is required';
    if (!form.prefix) errs.prefix = 'Prefix is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    // Map form state back to API data structure
    const apiData = {
        id: form.id,
        sequence_name: form.name,
        sequence_code: form.sequenceCode,
        prefix: form.prefix,
        suffix: form.suffix,
        seperator: form.separator,
        starting_no: form.startingNo,
    };
    onSave(apiData);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{initialData ? 'Update Sequence Generator' : 'Add Sequence Generator'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {initialData && <h2 className="text-danger text-center">{initialData.id}</h2>}
          <Form.Group className="mb-2">
            <Form.Label>Name<span className="text-danger">*</span></Form.Label>
            <Form.Control name="name" value={form.name || ''} onChange={handleChange} isInvalid={!!errors.name} />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Sequence Code</Form.Label>
            <Form.Control name="sequenceCode" value={form.sequenceCode || ''} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Demonstration</Form.Label>
            <Form.Control name="demonstration" value={form.demonstration || ''} readOnly />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Prefix<span className="text-danger">*</span></Form.Label>
            <Form.Control name="prefix" value={form.prefix || ''} onChange={handleChange} isInvalid={!!errors.prefix} />
            <Form.Control.Feedback type="invalid">{errors.prefix}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Suffix</Form.Label>
            <Form.Control name="suffix" value={form.suffix || ''} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Separator</Form.Label>
            <Form.Control name="separator" value={form.separator || ''} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Starting No</Form.Label>
            <Form.Control type="number" name="startingNo" value={form.startingNo || ''} onChange={handleChange} />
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

const SequenceGenerator = () => {
  const [sequences, setSequences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  const columns = [
    { key: 'current_no', label: 'Current No' },
    { key: 'sequence_name', label: 'Name' },
    { key: 'prefix', label: 'Prefix' },
    { key: 'seperator', label: 'Separator' },
    { key: 'demonstration', label: 'Demonstration' },
  ];

  const [visibleColumns, setVisibleColumns] = useState(columns.reduce((acc, col) => ({...acc, [col.key]: true}), {}));
  
  const fetchSequences = useCallback(async () => {
    try {
        setLoading(true);
        setError(null);
        setSuccess(null);
        const data = await getAllSequences();
        setSequences(Array.isArray(data) ? data : []);
    } catch (err) {
        setError('Failed to load sequences.');
    } finally {
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSequences();
  }, [fetchSequences]);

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
  const handleDelete = item => {
    setItemToDelete(item);
    setShowConfirm(true);
  };
  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    try {
        setSuccess(null);
        setError(null);
        await deleteSequence(itemToDelete.id);
        setSuccess('Sequence deleted successfully!');
        setShowConfirm(false);
        setItemToDelete(null);
        fetchSequences();
    } catch(err) {
        setError('Failed to delete sequence.');
        setShowConfirm(false);
    }
  };

  const handleSave = async (apiData) => {
    try {
        setSuccess(null);
        setError(null);
        if (editItem) {
          await updateSequence(editItem.id, apiData);
          setSuccess('Sequence updated successfully!');
        } else {
          await createSequence(apiData);
          setSuccess('Sequence created successfully!');
        }
        setShowModal(false);
        fetchSequences();
    } catch(err) {
        setError(editItem ? 'Failed to update sequence.' : 'Failed to create sequence.');
    }
  };

  const handleRecordsPerPageChange = (e) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedData = sequences.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(sequences.length / recordsPerPage);

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>Sequence Generator</h2></Col>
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
            <th style={{ width: 40 }}></th>
            {columns.map(col => visibleColumns[col.key] && <th key={col.key}>{col.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map(item => (
            <tr key={item.id}>
              <td>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                    {/* <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span> */}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => handleEdit(item)}>Edit</Dropdown.Item>
                    <Dropdown.Item onClick={() => handleDelete(item)} className="text-danger">Delete</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </td>
              {visibleColumns.current_no && <td>{item.current_no}</td>}
              {visibleColumns.sequence_name && <td>{item.sequence_name}</td>}
              {visibleColumns.prefix && <td>{item.prefix}</td>}
              {visibleColumns.seperator && <td>{item.seperator}</td>}
              {visibleColumns.demonstration && <td>{item.demonstration}</td>}
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="d-flex justify-content-between align-items-center mt-2">
        <ColumnManager columns={columns} visibleColumns={visibleColumns} onColumnToggle={handleColumnToggle} onSelectAll={handleSelectAll} />
        <div className="d-flex align-items-center">
          <div className="text-muted d-flex align-items-center" style={{ fontSize: 13 }}>
            Sequences per page
            <Form.Select size="sm" className="mx-2" style={{width: 'auto'}} value={recordsPerPage} onChange={handleRecordsPerPageChange}>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="30">30</option>
              <option value="40">40</option>
            </Form.Select>
            {paginatedData.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, sequences.length)} of {sequences.length} Records
          </div>
          <Pagination size="sm" className="ms-3 mb-0">
            <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c-1))} disabled={currentPage === 1 || totalPages === 0} />
            <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))} disabled={currentPage === totalPages || totalPages === 0} />
          </Pagination>
        </div>
      </div>
      </>
      )}
      <SequenceFormModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onSave={handleSave}
        initialData={editItem}
      />
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
        <Modal.Header closeButton>
            <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            Are you sure you want to delete the sequence &quot;{itemToDelete?.sequence_name}&quot;?
        </Modal.Body>
        <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleConfirmDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default SequenceGenerator; 