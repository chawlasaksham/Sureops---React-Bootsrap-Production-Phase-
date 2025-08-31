import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Button, Table, Dropdown, Modal, Form, Pagination, Spinner, Alert } from 'react-bootstrap';
import ColumnManager from '../components/ColumnManager';
import { getUsers, updateUser, deleteUser } from '../services/userMaintenanceAPI';

const UserFormModal = ({ show, onHide, onSave, initialData }) => {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  React.useEffect(() => {
    if (initialData) {
        setForm({
            userId: initialData.userId,
            fullName: initialData.fullName,
            email: initialData.email,
            usrGrpName: initialData.usrGrpName,
        });
    } else {
        setForm({});
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!form.fullName) errs.fullName = 'Full Name is required';
    if (!form.email) errs.email = 'Email is required';
    if (!form.usrGrpName) errs.usrGrpName = 'User Group Name is required';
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
        <Modal.Title>Edit User</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>User Id</Form.Label>
            <Form.Control name="userId" value={form.userId || ''} disabled />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control name="fullName" value={form.fullName || ''} onChange={handleChange} isInvalid={!!errors.fullName} />
            <Form.Control.Feedback type="invalid">{errors.fullName}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control name="email" value={form.email || ''} onChange={handleChange} isInvalid={!!errors.email} />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>User Group Name</Form.Label>
            <Form.Control name="usrGrpName" value={form.usrGrpName || ''} onChange={handleChange} isInvalid={!!errors.usrGrpName} />
            <Form.Control.Feedback type="invalid">{errors.usrGrpName}</Form.Control.Feedback>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>Cancel</Button>
          <Button type="submit" variant="primary">Update</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

const UserMaintenance = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  
  const columns = [
      { key: 'userId', label: 'User Id'},
      { key: 'fullName', label: 'Full Name'},
      { key: 'email', label: 'Email'},
      { key: 'usrGrpName', label: 'User Group Name'},
  ];

  const [visibleColumns, setVisibleColumns] = useState(columns.reduce((acc, col) => ({...acc, [col.key]: true}), {}));

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleColumnToggle = (key) => {
      setVisibleColumns(prev => ({...prev, [key]: !prev[key]}));
  }

  const handleSelectAll = (e) => {
      e.preventDefault();
      const allVisible = Object.values(visibleColumns).every(v => v);
      setVisibleColumns(columns.reduce((acc, col) => ({...acc, [col.key]: !allVisible}), {}));
  }

  const handleEdit = user => {
    setEditUser(user);
    setShowModal(true);
  };
  const handleDelete = user => {
    setUserToDelete(user);
    setShowConfirm(true);
  };
  const handleSave = async (form) => {
    try {
      await updateUser(editUser.userId, form);
      setShowModal(false);
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };
  const handleConfirmDelete = async () => {
    try {
      await deleteUser(userToDelete.userId);
      setShowConfirm(false);
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };
  
  const handleRecordsPerPageChange = (e) => {
      setRecordsPerPage(Number(e.target.value));
      setCurrentPage(1);
  }

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedUsers = users.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(users.length / recordsPerPage);

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>User Maintenance</h2></Col>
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
          {paginatedUsers.map((user, idx) => (
            <tr key={user.userId || idx}>
              <td>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                    {/* <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span> */}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => handleEdit(user)}>Edit</Dropdown.Item>
                    <Dropdown.Item onClick={() => handleDelete(user)}>Delete</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </td>
              {visibleColumns.userId && <td>{user.userId}</td>}
              {visibleColumns.fullName && <td>{user.fullName}</td>}
              {visibleColumns.email && <td>{user.email}</td>}
              {visibleColumns.usrGrpName && <td>{user.usrGrpName}</td>}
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
            {paginatedUsers.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, users.length)} of {users.length} Records
          </div>
          <Pagination size="sm" className="ms-3 mb-0">
              <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c-1))} disabled={currentPage === 1 || totalPages === 0} />
              <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))} disabled={currentPage === totalPages || totalPages === 0} />
          </Pagination>
        </div>
      </div>
      </>
      )}
      <UserFormModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onSave={handleSave}
        initialData={editUser}
      />
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Delete user &quot;{userToDelete?.fullName}&quot;?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleConfirmDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default UserMaintenance; 