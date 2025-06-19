import React, { useState } from 'react';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import AppNavbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import MenuTable from '../components/MenuTable';
import MenuFormModal from '../components/MenuFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import ToastAlert from '../components/ToastAlert';

const initialMenus = [
  { id: 1, name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
  { id: 2, name: 'Projects', path: '/projects', icon: 'flag' },
  { id: 3, name: 'Settings', path: '/settings', icon: 'tools' },
];

const MenuMaintenance = () => {
  const [menuItems, setMenuItems] = useState(initialMenus);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', variant: 'success' });
  const [nextId, setNextId] = useState(4);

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
  const handleSave = form => {
    if (editItem) {
      setMenuItems(menuItems.map(m => (m.id === editItem.id ? { ...editItem, ...form } : m)));
      setToast({ show: true, message: 'Menu updated!', variant: 'success' });
    } else {
      setMenuItems([...menuItems, { ...form, id: nextId }]);
      setNextId(nextId + 1);
      setToast({ show: true, message: 'Menu added!', variant: 'success' });
    }
    setShowModal(false);
  };
  const handleConfirmDelete = () => {
    setMenuItems(menuItems.filter(m => m.id !== deleteItem.id));
    setToast({ show: true, message: 'Menu deleted!', variant: 'success' });
    setShowConfirm(false);
  };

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
                <Button onClick={handleAdd}>Add Menu Item</Button>
              </Col>
            </Row>
            <MenuTable
              menuItems={menuItems}
              onEdit={handleEdit}
              onDelete={handleDelete}
              search={search}
            />
          </Col>
        </Row>
      </Container>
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
