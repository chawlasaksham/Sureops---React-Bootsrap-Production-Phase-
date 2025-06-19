import React from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';

const ToastAlert = ({ show, onClose, message, variant = 'success' }) => (
  <ToastContainer position="top-end" className="p-3">
    <Toast bg={variant} show={show} onClose={onClose} delay={3000} autohide>
      <Toast.Body className="text-white">{message}</Toast.Body>
    </Toast>
  </ToastContainer>
);
export default ToastAlert;
