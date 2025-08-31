import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const MenuFormModal = ({ show, onHide, onSave, initialData }) => {
  const [form, setForm] = useState({
    id: '',
    name: '',
    sequence: '',
    moduleName: '',
    status: 'Enable',
    path: '',
    icon: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) setForm({
      id: initialData.menuItemId || initialData.id || '',
      name: initialData.menuItemDesc || initialData.name || '',
      sequence: initialData.itemSeq || initialData.sequence || '',
      moduleName: initialData.moduleName || '',
      status: initialData.status || 'Enable',
      path: initialData.main_menu_action_name || initialData.path || '',
      icon: initialData.main_menu_icon_name || initialData.icon || '',
    });
    else setForm({ id: '', name: '', sequence: '', moduleName: '', status: 'Enable', path: '', icon: '' });
  }, [initialData, show]);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Menu Item Name is required';
    if (!form.sequence) errs.sequence = 'Sequence is required';
    if (!form.moduleName) errs.moduleName = 'Module Name is required';
    if (!form.status) errs.status = 'Status is required';
    if (!form.path) errs.path = 'Menu Action Link is required';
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
        <Modal.Title>{initialData ? 'Update Menu Maintenance' : 'Add Menu Maintenance'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {initialData && (
            <div className="text-center mb-3" style={{ fontSize: 18, color: '#333', fontWeight: 700 }}>
              <div>Menu Item ID: <span style={{ color: 'red' }}>{form.id}</span></div>
            </div>
          )}
          <Form.Group className="mb-3">
            <Form.Label>Menu ID<span style={{ color: 'red' }}>*</span></Form.Label>
            <Form.Control name="menuId" value={initialData ? (initialData.menuId ?? 0) : 0} readOnly disabled />
          </Form.Group>
          {initialData && (
            <Form.Group className="mb-3">
              <Form.Label>Menu Item ID</Form.Label>
              <Form.Control name="id" value={form.id} readOnly disabled />
            </Form.Group>
          )}
          <Form.Group className="mb-3">
            <Form.Label>Menu Item Name<span style={{ color: 'red' }}>*</span></Form.Label>
            <Form.Control name="name" value={form.name} onChange={handleChange} isInvalid={!!errors.name} />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Sequence</Form.Label>
            <Form.Control name="sequence" value={form.sequence} onChange={handleChange} isInvalid={!!errors.sequence} />
            <Form.Control.Feedback type="invalid">{errors.sequence}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Module Name</Form.Label>
            <Form.Control name="moduleName" value={form.moduleName} onChange={handleChange} isInvalid={!!errors.moduleName} />
            <Form.Control.Feedback type="invalid">{errors.moduleName}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select name="status" value={form.status} onChange={handleChange} isInvalid={!!errors.status}>
              <option value="Enable">Enable</option>
              <option value="Disable">Disable</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.status}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Menu Action Link</Form.Label>
            <Form.Control name="path" value={form.path} onChange={handleChange} isInvalid={!!errors.path} />
            <Form.Control.Feedback type="invalid">{errors.path}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Menu Icon Name</Form.Label>
            <Form.Control name="icon" value={form.icon} onChange={handleChange} />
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
export default MenuFormModal;
