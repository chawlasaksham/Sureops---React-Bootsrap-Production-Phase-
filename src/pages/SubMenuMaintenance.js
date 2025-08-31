import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Row, Col, Button, Table, Dropdown, Form, Modal, Pagination, Spinner, Alert } from 'react-bootstrap';
import ColumnManager from '../components/ColumnManager';
import {
  getSubmenuItems,
  addSubmenuItem,
  updateSubmenuItem,
  deleteSubmenuItem
} from '../services/MenuMaintenanceAPI';

const columns = [
  { key: 'no', label: 'NO.' },
  { key: 'name', label: 'Sub-Menu Item Name' },
  { key: 'menuId', label: 'ID' },
  { key: 'sequence', label: 'Sequence' },
  { key: 'moduleName', label: 'Module Name' },
  { key: 'path', label: 'Menu Action Link' },
  { key: 'status', label: 'Status' },
];

const SubMenuFormModal = ({ show, onHide, onSave, initialData, menuId, loading }) => {
  const [form, setForm] = useState(initialData || { menuId: menuId || '', name: '', sequence: '', moduleName: '', status: 'Enable', path: '' });
  React.useEffect(() => {
    if (initialData) {
      setForm({
        menuId: initialData.menuId || menuId || '',
        name: initialData.menuItemDesc || initialData.name || '',
        sequence: initialData.itemSeq || initialData.sequence || '',
        moduleName: initialData.moduleName || '',
        status: initialData.status === true ? 'Enable' : initialData.status || 'Enable',
        path: initialData.main_menu_action_name || initialData.path || ''
      });
    } else {
      setForm({ menuId: menuId || '', name: '', sequence: '', moduleName: '', status: 'Enable', path: '' });
    }
  }, [initialData, show, menuId]);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => { e.preventDefault(); onSave(form); };
  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>{initialData ? 'Update Sub Menu Maintenance' : 'Add Sub Menu Maintenance'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {initialData && <div className="text-center mb-3" style={{ fontSize: 32, color: 'red', fontWeight: 700 }}>{form.menuId}</div>}
          <Form.Group className="mb-3">
            <Form.Label>Menu ID*</Form.Label>
            <Form.Control name="menuId" value={form.menuId} disabled readOnly />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Menu Item Name*</Form.Label>
            <Form.Control name="name" value={form.name} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Sequence</Form.Label>
            <Form.Control name="sequence" value={form.sequence} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Module Name</Form.Label>
            <Form.Control name="moduleName" value={form.moduleName} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select name="status" value={form.status} onChange={handleChange}>
              <option value="Enable">Enable</option>
              <option value="Disable">Disable</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Menu Action Link</Form.Label>
            <Form.Control name="path" value={form.path} onChange={handleChange} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>CANCEL</Button>
          <Button type="submit" variant="primary" disabled={loading}>{loading ? <Spinner size="sm" /> : (initialData ? 'UPDATE' : 'ADD')}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

const SubMenuMaintenance = () => {
  const location = useLocation();
  const menuId = location.state?.menuId;
  const [subMenus, setSubMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState(columns.reduce((acc, col) => ({ ...acc, [col.key]: true }), {}));
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchSubMenus = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSubmenuItems(menuId);
      setSubMenus(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.message || 'Failed to fetch sub menus');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (menuId) fetchSubMenus();
  }, [menuId]);

  const handleColumnToggle = (key) => setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
  const handleSelectAll = (e) => {
    e.preventDefault();
    const allVisible = Object.values(visibleColumns).every(v => v);
    setVisibleColumns(columns.reduce((acc, col) => ({ ...acc, [col.key]: !allVisible }), {}));
  };
  const handleAdd = () => { setEditItem(null); setShowModal(true); };
  const handleEdit = item => { setEditItem(item); setShowModal(true); };
  const handleDelete = async (item) => {
    setModalLoading(true);
    try {
      await deleteSubmenuItem(item.menuItemId || item.id);
      await fetchSubMenus();
    } catch (err) {
      setError(err?.message || 'Delete failed');
    } finally {
      setModalLoading(false);
    }
  };
  const handleSave = async (form) => {
    setModalLoading(true);
    try {
      if (editItem) {
        await updateSubmenuItem(editItem.menuItemId || editItem.id, {
          menuItemDesc: form.name,
          menuId: menuId,
          itemSeq: Number(form.sequence),
          moduleName: form.moduleName,
          main_menu_action_name: form.path,
          main_menu_icon_name: editItem.main_menu_icon_name || 'fa-circle',
          status: form.status
        });
      } else {
        await addSubmenuItem(menuId, {
          menuItemDesc: form.name,
          menuId: menuId,
          itemSeq: Number(form.sequence),
          moduleName: form.moduleName,
          main_menu_action_name: form.path,
          main_menu_icon_name: 'fa-circle',
          status: form.status
        });
      }
      setShowModal(false);
      await fetchSubMenus();
    } catch (err) {
      setError(err?.message || 'Save failed');
    } finally {
      setModalLoading(false);
    }
  };
  const handleRecordsPerPageChange = (e) => { setRecordsPerPage(Number(e.target.value)); setCurrentPage(1); };
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedData = subMenus.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(subMenus.length / recordsPerPage);

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>Sub-Menu Maintenance</h2></Col>
        <Col className="text-end"><Button onClick={handleAdd}>+ ADD NEW</Button></Col>
      </Row>
      {loading ? (
        <div className="text-center my-4"><Spinner animation="border" /></div>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : (
        <Table hover responsive bordered>
          <thead>
            <tr>
              <th></th>
              {columns.map(col => visibleColumns[col.key] && <th key={col.key}>{col.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr><td colSpan={columns.length + 1} className="text-center text-muted">No sub menus found for this menu.</td></tr>
            ) : paginatedData.map((item, idx) => (
              <tr key={item.menuItemId || item.id}>
                <td>
                  <Dropdown align="end">
                    <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                      <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span>
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item onClick={() => handleEdit(item)}>Edit</Dropdown.Item>
                      <Dropdown.Item onClick={() => handleDelete(item)} disabled={modalLoading}>{modalLoading ? <Spinner size="sm" /> : 'Delete'}</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </td>
                {visibleColumns.no && <td>{idx + 1 + indexOfFirstRecord}</td>}
                {visibleColumns.name && <td>{item.menuItemDesc || item.name}</td>}
                {visibleColumns.menuId && <td>{item.menuId}</td>}
                {visibleColumns.sequence && <td>{item.itemSeq || item.sequence}</td>}
                {visibleColumns.moduleName && <td>{item.moduleName}</td>}
                {visibleColumns.path && <td>{item.main_menu_action_name || item.path}</td>}
                {visibleColumns.status && <td>{item.status === true || item.status === 'Enable' ? 'Enable' : 'Disable'}</td>}
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      <div className="d-flex justify-content-between align-items-center mt-2">
        <ColumnManager columns={columns} visibleColumns={visibleColumns} onColumnToggle={handleColumnToggle} onSelectAll={handleSelectAll} />
        <div className="d-flex align-items-center">
          <div className="text-muted d-flex align-items-center" style={{ fontSize: 13 }}>
            Users per page
            <Form.Select size="sm" className="mx-2" style={{ width: 'auto' }} value={recordsPerPage} onChange={handleRecordsPerPageChange}>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="30">30</option>
              <option value="40">40</option>
            </Form.Select>
            {paginatedData.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, subMenus.length)} of {subMenus.length} users
          </div>
          <Pagination size="sm" className="ms-3 mb-0">
            <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c - 1))} disabled={currentPage === 1 || totalPages === 0} />
            <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c + 1))} disabled={currentPage === totalPages || totalPages === 0} />
          </Pagination>
        </div>
      </div>
      <SubMenuFormModal show={showModal} onHide={() => setShowModal(false)} onSave={handleSave} initialData={editItem} menuId={menuId} loading={modalLoading} />
    </>
  );
};

export default SubMenuMaintenance; 