import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form, Table, Dropdown, Pagination } from 'react-bootstrap';
import MenuFormModal from '../components/MenuFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import ToastAlert from '../components/ToastAlert';
import ColumnManager from '../components/ColumnManager';
import {
  fetchMenuItems,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem
} from '../services/MenuMaintenanceAPI';
import { useNavigate } from 'react-router-dom';
import { BsThreeDotsVertical } from 'react-icons/bs';

const initialMenus = [
  { id: 1, name: 'project', sequence: 1000, moduleName: 'project', path: 'project', status: 'Enable' },
  { id: 2, name: 'SiteBuilder', sequence: 1500, moduleName: 'Create Site', path: 'Create Site', status: 'Enable' },
  { id: 3, name: 'dashboard', sequence: 2000, moduleName: 'dashboard', path: 'dash', status: 'Enable' },
  { id: 4, name: 'Security', sequence: 3000, moduleName: 'sec3000', path: 'security', status: 'Enable' },
  { id: 5, name: 'Super Admin', sequence: 4000, moduleName: 'Super Admin', path: 'superadmin', status: 'Enable' },
  { id: 6, name: 'Data Management', sequence: 4500, moduleName: 'DataManagement', path: 'datamanage', status: 'Enable' },
  { id: 7, name: 'Vault', sequence: 5000, moduleName: 'Vault', path: 'test', status: 'Enable' },
  { id: 8, name: 'CRM', sequence: 6000, moduleName: 'crm', path: 'crm', status: 'Enable' },
  { id: 9, name: 'Application Mgmt', sequence: 7000, moduleName: 'Application Mgmt', path: 'Application Mgmt', status: 'Enable' },
  { id: 10, name: 'Masters', sequence: 9000, moduleName: 'Masters', path: 'Masters', status: 'Enable' },
  { id: 11, name: 'HR', sequence: 8000, moduleName: 'HR', path: 'hr', status: 'Enable' },
  { id: 12, name: 'Finance', sequence: 8500, moduleName: 'Finance', path: 'finance', status: 'Disable' },
];

const MenuMaintenance = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', variant: 'success' });
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const columns = [
    { key: 'name', label: 'Name'},
    { key: 'sequence', label: 'Sequence'},
    { key: 'moduleName', label: 'Module Name'},
    { key: 'path', label: 'Path'},
    { key: 'status', label: 'Status'},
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

  const handleAdd = () => {
    setEditItem(null);
    setShowModal(true);
  };
  const handleEdit = item => {
    setEditItem(item);
    setShowModal(true);
  };
  const handleDelete = item => {
    setDeleteItem(item);
    setShowConfirm(true);
  };
  const handleSave = async (form) => {
    try {
      setLoading(true);
      if (editItem) {
        // Update
        const updated = await updateMenuItem(editItem.menuItemId || editItem.id, {
          menuItemDesc: form.name,
          menuId: 0,
          itemSeq: Number(form.sequence),
          moduleName: form.moduleName,
          main_menu_action_name: form.path,
          main_menu_icon_name: form.icon || 'fa-circle',
          status: form.status
        });
        setMenuItems(menuItems.map(m => (m.menuItemId === updated.menuItemId || m.id === updated.menuItemId) ? updated : m));
        setToast({ show: true, message: 'Menu updated!', variant: 'success' });
      } else {
        // Add
        const created = await addMenuItem({
          menuItemDesc: form.name,
          menuId: 0,
          itemSeq: Number(form.sequence),
          moduleName: form.moduleName,
          main_menu_action_name: form.path,
          main_menu_icon_name: form.icon || 'fa-circle',
          status: form.status
        });
        setMenuItems([...menuItems, created]);
        setToast({ show: true, message: 'Menu added!', variant: 'success' });
      }
      setShowModal(false);
    } catch (err) {
      setToast({ show: true, message: err?.message || 'Operation failed', variant: 'danger' });
    } finally {
      setLoading(false);
    }
  };
  const handleConfirmDelete = async () => {
    if (!deleteItem) return;
    try {
      setLoading(true);
      await deleteMenuItem(deleteItem.menuItemId || deleteItem.id);
      setMenuItems(menuItems.filter(m => (m.menuItemId || m.id) !== (deleteItem.menuItemId || deleteItem.id)));
      setToast({ show: true, message: 'Menu deleted!', variant: 'success' });
    } catch (err) {
      setToast({ show: true, message: err?.message || 'Delete failed', variant: 'danger' });
    } finally {
      setLoading(false);
      setShowConfirm(false);
    }
  };

  const handleRecordsPerPageChange = (e) => {
    setRecordsPerPage(Number(e.target.value));
    setCurrentPage(1);
  }

  const filteredMenuItems = menuItems.filter(item => {
    const name = (item.menuItemDesc || item.name || '').toLowerCase();
    const path = (item.main_menu_action_name || item.path || '').toLowerCase();
    return name.includes(search.toLowerCase()) || path.includes(search.toLowerCase());
  });

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const paginatedData = filteredMenuItems.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredMenuItems.length / recordsPerPage);

  useEffect(() => {
    setLoading(true);
    fetchMenuItems()
      .then(data => setMenuItems(data))
      .catch(err => setError(err?.message || 'Failed to fetch menu items'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col xs={12} md={6}>
          <h2>Menu Maintenance</h2>
        </Col>
        <Col xs={8} md={4} className="mb-2 mb-md-0">
          <Form.Control
            type="text"
            placeholder="Search by name or path..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </Col>
        <Col xs={4} md={2} className="text-end">
          <Button onClick={handleAdd}>+ Add</Button>
        </Col>
      </Row>
      {loading && <div className="text-center my-4">Loading...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <Table hover responsive bordered>
        <thead>
          <tr>
          <th style={{ width: 60 }}></th>
            
            {columns.map(col => visibleColumns[col.key] && <th key={col.key}>{col.label}</th>)}
            <th style={{ width: 100 }}>Sub Menu</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map(item => (
            <tr key={item.menuItemId || item.id}>
              <td>
                <Dropdown align="end">
                  <Dropdown.Toggle variant="link" style={{ color: '#333', fontSize: 22, padding: 0, border: 'none' }}>
                      {/* <span style={{ fontSize: 22, cursor: 'pointer' }}>⋮</span> */}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                      <Dropdown.Item onClick={() => handleEdit(item)}>Edit</Dropdown.Item>
                      <Dropdown.Item onClick={() => handleDelete(item)}>Delete</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </td>
              {visibleColumns.name && <td>{item.menuItemDesc || item.name}</td>}
              {visibleColumns.sequence && <td>{item.itemSeq || item.sequence}</td>}
              {visibleColumns.moduleName && <td>{item.moduleName}</td>}
              {visibleColumns.path && <td>{item.main_menu_action_name || item.path}</td>}
              {visibleColumns.status && <td>{item.status === true || item.status === 'Enable' ? 'Enable' : 'Disable'}</td>}
             <td className="text-center align-middle p-0" style={{whiteSpace: 'nowrap'}}>
                <Button
                  variant="link"
                  style={{ padding: 0, fontSize: 20, lineHeight: 1 }}
                  onClick={() => navigate('/submenu', { state: { menuId: item.menuItemId || item.id } })}
                  title="Go to Sub Menu Maintenance"
                >
                  <span style={{ fontSize: 20, lineHeight: 1 }}>&#9776;</span>
                </Button>
              </td>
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
            {paginatedData.length > 0 ? indexOfFirstRecord + 1 : 0} - {Math.min(indexOfLastRecord, menuItems.length)} of {menuItems.length} Records
          </div>
          <Pagination size="sm" className="ms-3 mb-0">
              <Pagination.Prev onClick={() => setCurrentPage(c => Math.max(1, c-1))} disabled={currentPage === 1 || totalPages === 0} />
              <Pagination.Next onClick={() => setCurrentPage(c => Math.min(totalPages, c+1))} disabled={currentPage === totalPages || totalPages === 0} />
          </Pagination>
        </div>
      </div>
      <MenuFormModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onSave={handleSave}
        initialData={editItem}
      />
      <ConfirmDialog
        show={showConfirm}
        onHide={() => setShowConfirm(false)}
        onConfirm={handleConfirmDelete}
        message={`Delete menu item "${deleteItem?.name}"?`}
      />
      <ToastAlert
        show={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
        message={toast.message}
        variant={toast.variant}
      />
    </>
  );
};
export default MenuMaintenance;
