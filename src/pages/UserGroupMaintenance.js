import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Button, Table, Dropdown, Modal, Form, Pagination, Spinner, Alert } from 'react-bootstrap';
import ColumnManager from '../components/ColumnManager';
import { getGroups, addGroup, updateGroup, deleteGroup } from '../services/userGroupMaintenanceAPI';

const GroupFormModal = ({ show, onHide, onSave, initialData }) => {
  const [form, setForm] = useState(initialData || { groupNo: '', groupName: '', description: '', groupLevel: '', status: 'E' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initialData || { groupNo: '', groupName: '', description: '', groupLevel: '', status: 'E' });
  }, [initialData, show]);

  const validate = () => {
    const errs = {};
    if (!form.groupNo && !initialData) errs.groupNo = 'User Group No is required';
    if (!form.groupName) errs.groupName = 'Group Name is required';
    if (!form.description) errs.description = 'Description is required';
    if (!form.groupLevel) errs.groupLevel = 'Group Level is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>{initialData ? 'Edit User Group' : 'Add User Group'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>User Group No</Form.Label>
            <Form.Control name="groupNo" value={form.groupNo} onChange={handleChange} isInvalid={!!errors.groupNo} disabled={!!initialData} />
            <Form.Control.Feedback type="invalid">{errors.groupNo}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Group Name</Form.Label>
            <Form.Control name="groupName" value={form.groupName} onChange={handleChange} isInvalid={!!errors.groupName} />
            <Form.Control.Feedback type="invalid">{errors.groupName}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control name="description" value={form.description} onChange={handleChange} isInvalid={!!errors.description} />
            <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Group Level</Form.Label>
            <Form.Control name="groupLevel" type="number" value={form.groupLevel} onChange={handleChange} isInvalid={!!errors.groupLevel} />
            <Form.Control.Feedback type="invalid">{errors.groupLevel}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select name="status" value={form.status} onChange={handleChange}>
              <option value="E">Enable</option>
              <option value="D">Disable</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>Cancel</Button>
          <Button type="submit" variant="primary">{initialData ? 'Update' : 'Add'}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

const UserGroupMaintenance = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editGroup, setEditGroup] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteGroup, setDeleteGroup] = useState(null);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  const columns = [
      { key: 'groupName', label: 'Group Name'},
      { key: 'groupLevel', label: 'Group Level'},
      { key: 'status', label: 'Status'},
      { key: 'updatedDate', label: 'Updated Date'},
  ];

  const [visibleColumns, setVisibleColumns] = useState(columns.reduce((acc, col) => ({...acc, [col.key]: true}), {}));

  const fetchGroups = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getGroups();
      setGroups(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGroups();
  }, [fetchGroups]);

  const handleColumnToggle = (key) => {
      setVisibleColumns(prev => ({...prev, [key]: !prev[key]}));
  }

  const handleSelectAll = (e) => {
      e.preventDefault();
      const allVisible = Object.values(visibleColumns).every(v => v);
      setVisibleColumns(columns.reduce((acc, col) => ({...acc, [col.key]: !allVisible}), {}));
  }

  const handleAdd = () => {
    setEditGroup(null);
    setShowModal(true);
  };

  const handleEdit = group => {
    setEditGroup(group);
    setShowModal(true);
  };

  const handleDelete = group => {
    setDeleteGroup(group);
    setShowConfirm(true);
  };

  const handleSave = async (form) => {
    try {
      if (editGroup) {
        await updateGroup(editGroup.id, { ...form, updatedDate: new Date().toISOString() });
      } else {
        await addGroup({ ...form, id: Date.now(), updatedDate: new Date().toISOString() });
      }
      setShowModal(false);
      fetchGroups();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleConfirmDelete = async () => {
    try {
        await deleteGroup(deleteGroup.id);
        setShowConfirm(false);
        fetchGroups();
    } catch (err) {
        setError(err.message)
    }
  };

  const handleRecordsPerPageChange = (e) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1);
  }

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedData = groups.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(groups.length / recordsPerPage);

  const getStatusLabel = (status) => {
    return status === 'E' ? 'Enable' : 'Disable';
  }

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>User Group Maintenance</h2></Col>
        <Col className="text-end">
          <Button onClick={handleAdd} className="me-2">+ Add</Button>
          <Button variant="outline-primary" className="me-2">DOWNLOAD TEMPLATE</Button>
          <Button variant="primary" className="me-2">IMPORT</Button>
          <Button variant="outline-success">EXPORT AS XLSX</Button>
        </Col>
      </Row>
      {error && <Alert variant="danger">{error}</Alert>}
      {loading ? (
        <div className="text-center">
            <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
            </Spinner>
        </div>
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
          {paginatedData.map((group) => (
            <tr key={group.id}>
              <td>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                    {/* <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span> */}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => handleEdit(group)}>Edit</Dropdown.Item>
                    <Dropdown.Item onClick={() => handleDelete(group)}>Delete</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </td>
              {visibleColumns.groupName && <td>{group.groupName}</td>}
              {visibleColumns.groupLevel && <td>{group.groupLevel}</td>}
              {visibleColumns.status && <td>{getStatusLabel(group.status)}</td>}
              {visibleColumns.updatedDate && <td>{new Date(group.updatedDate).toLocaleString()}</td>}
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
            {paginatedData.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, groups.length)} of {groups.length} Records
          </div>
          <Pagination size="sm" className="ms-3 mb-0">
              <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c-1))} disabled={currentPage === 1 || totalPages === 0} />
              <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))} disabled={currentPage === totalPages || totalPages === 0} />
          </Pagination>
        </div>
      </div>
      </>
      )}
      <GroupFormModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onSave={handleSave}
        initialData={editGroup}
      />
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Delete user group &quot;{deleteGroup?.groupName}&quot;?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleConfirmDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default UserGroupMaintenance; 