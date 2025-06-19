import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import AppNavbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import MenuTable from '../components/MenuTable';
import MenuFormModal from '../components/MenuFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import ToastAlert from '../components/ToastAlert';
import {
  fetchMenuItems,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem
} from '../services/MenuMaintenanceAPI';

const MenuMaintenance = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', variant: 'success' });
  const [loading, setLoading] = useState(false);

  // Fetch menu items on mount
  useEffect(() => {
    loadMenus();
  }, []);

  const loadMenus = async () => {
    setLoading(true);
    try {
      const items = await fetchMenuItems();
      setMenuItems(items);
    } catch (error) {
      setToast({ show: true, message: 'Failed to fetch menu items', variant: 'danger' });
    } finally {
      setLoading(false);
    }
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
    setDeleteItem(item);
    setShowConfirm(true);
  };
  const handleSave = async form => {
    try {
      if (editItem) {
        await updateMenuItem(editItem.menuItemId || editItem.id, form);
        setToast({ show: true, message: 'Menu updated!', variant: 'success' });
      } else {
        await addMenuItem(form);
        setToast({ show: true, message: 'Menu added!', variant: 'success' });
      }
      setShowModal(false);
      loadMenus();
    } catch (error) {
      setToast({ show: true, message: 'Failed to save menu item', variant: 'danger' });
    }
  };
  const handleConfirmDelete = async () => {
    try {
      await deleteMenuItem(deleteItem.menuItemId || deleteItem.id);
      setToast({ show: true, message: 'Menu deleted!', variant: 'success' });
      setShowConfirm(false);
      loadMenus();
    } catch (error) {
      setToast({ show: true, message: 'Failed to delete menu item', variant: 'danger' });
    }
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
        message={`Delete menu item "${deleteItem?.name || deleteItem?.menuItemDesc}"?`}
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
