import React, { useState } from 'react';
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import ToastAlert from '../components/ToastAlert';

const SignIn = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Input validation
    if (!form.email || !form.password) {
      setError("Email and Password are required");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        "http://157.66.191.31:34530/back/token/session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        },
      );

      if (response.ok) {
        const responseData = await response.json();
        localStorage.setItem('authToken', responseData.token);
        // Optionally store user info as well
        // localStorage.setItem('user', JSON.stringify(responseData.user));
        navigate("/admin/index");
      } else {
        const errorResponse = await response.json();
        setError(
          "Login failed: " +
            (errorResponse.operationMessage || "Invalid email or password"),
        );
      }
    } catch (error) {
      setError("Something went wrong! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <Row className="w-100 justify-content-center">
        <Col md={6} lg={4}>
          <Card>
            <Card.Body>
              <h3 className="mb-4 text-center">Sign In</h3>
              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control name="email" type="text" value={form.email} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control name="password" type="password" value={form.password} onChange={handleChange} required />
                </Form.Group>
                <Button type="submit" variant="primary" className="w-100" disabled={loading}>Sign In</Button>
              </Form>
              <div className="mt-3 text-center">
                <span>Don&apos;t have an account? <Link to="/SignUp">Sign Up</Link></span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <ToastAlert show={showToast} onClose={() => setShowToast(false)} message={error} variant={error ? 'danger' : 'success'} />
    </Container>
  );
};
export default SignIn;

