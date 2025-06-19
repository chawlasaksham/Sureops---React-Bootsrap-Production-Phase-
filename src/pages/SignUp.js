import React, { useState } from 'react';
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { signUp, setCurrentUser } from '../services/authService';
import ToastAlert from '../components/ToastAlert';

const SignUp = () => {
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await signUp(form);
      setCurrentUser(JSON.stringify(res));
      setShowToast(true);
      setTimeout(() => navigate('/MenuMaintenance'), 1000);
    } catch (err) {
      setError('Registration failed');
      setShowToast(true);
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <Row className="w-100 justify-content-center">
        <Col md={6} lg={4}>
          <Card>
            <Card.Body>
              <h3 className="mb-4 text-center">Sign Up</h3>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control name="name" value={form.name} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control name="email" type="email" value={form.email} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control name="password" type="password" value={form.password} onChange={handleChange} required />
                </Form.Group>
                <Button type="submit" variant="primary" className="w-100">Sign Up</Button>
              </Form>
              <div className="mt-3 text-center">
                <span>Already have an account? <Link to="/SignIn">Sign In</Link></span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <ToastAlert show={showToast} onClose={() => setShowToast(false)} message={error ? error : 'Registration successful!'} variant={error ? 'danger' : 'success'} />
    </Container>
  );
};
export default SignUp;
