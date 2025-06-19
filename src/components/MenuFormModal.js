import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';

const MenuFormModal = ({ show, onHide, onSave, initialData }) => {
  const [form, setForm] = useState({ name: '', path: '', icon: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) setForm(initialData);
    else setForm({ name: '', path: '', icon: '' });
  }, [initialData, show]);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Menu Name is required';
    if (!form.path) errs.path = 'Path is required';
    if (!form.icon) errs.icon = 'Icon is required';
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
        <Modal.Title>{initialData ? 'Edit Menu Item' : 'Add Menu Item'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Menu Name</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Path</Form.Label>
            <Form.Control
              name="path"
              value={form.path}
              onChange={handleChange}
              isInvalid={!!errors.path}
            />
            <Form.Control.Feedback type="invalid">{errors.path}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Icon</Form.Label>
            <Form.Control
              name="icon"
              value={form.icon}
              onChange={handleChange}
              isInvalid={!!errors.icon}
            />
            <Form.Control.Feedback type="invalid">{errors.icon}</Form.Control.Feedback>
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
