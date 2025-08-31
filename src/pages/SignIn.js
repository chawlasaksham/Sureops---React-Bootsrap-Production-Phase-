import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Nav,
} from 'react-bootstrap';
import { FaGoogle, FaGithub } from 'react-icons/fa';
import { setCurrentUser } from '../utils/tokenService';

const mockUser = {
  name: 'Demo User',
  email: 'demo@cloudnsure.com',
  token: 'mock-jwt-token',
};

const CloudnSureLogo = () => (
  <div className="d-flex align-items-center justify-content-center mb-4">
    <div
      className="d-flex align-items-center justify-content-center me-2"
      style={{
        width: '24px',
        height: '24px',
        backgroundColor: '#4285F4',
        borderRadius: '4px',
        color: 'white',
        fontSize: '14px',
        fontWeight: 'bold',
      }}
    >
      D
    </div>
    <span style={{ fontSize: '18px', fontWeight: '600', color: '#333' }}>
      CloundnSure
    </span>
  </div>
);

const SignIn = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (!email || !password) {
      setError('Email and Password are required');
      setLoading(false);
      return;
    }
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}token/session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!response.ok) {
        const err = await response.json();
        setError(err.message || 'Login failed');
        setLoading(false);
        return;
      }
      const responseData = await response.json();
      console.log('Login response:', responseData);
      setCurrentUser(JSON.stringify(responseData.item));
      setLoading(false);
      navigate('/dashboard');
    } catch (err) {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  const handleSignUp = () => {
    setActiveTab('signup');
    // Optionally, navigate to a SignUp page or show a form
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    alert('Forgot password is not implemented in demo.');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f8f9fa',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5} xxl={4}>
            <Card className="shadow-lg border-0" style={{ borderRadius: '12px', overflow: 'hidden' }}>
              <Card.Body className="p-5">
                <CloudnSureLogo />
                <div className="text-center mb-4">
                  <h2 className="fw-bold mb-2" style={{ color: '#333' }}>
                    Welcome Back
                  </h2>
                  <p className="text-muted mb-0">Sign in to your account</p>
                </div>
                <Nav
                  variant="pills"
                  className="justify-content-center mb-4"
                  style={{ backgroundColor: '#f8f9fa', borderRadius: '8px', padding: '4px' }}
                >
                  <Nav.Item style={{ flex: 1 }}>
                    <Nav.Link
                      active={activeTab === 'signin'}
                      onClick={() => setActiveTab('signin')}
                      className="text-center"
                      style={{
                        borderRadius: '6px',
                        fontWeight: '500',
                        color: activeTab === 'signin' ? '#fff' : '#666',
                        backgroundColor: activeTab === 'signin' ? '#4285F4' : 'transparent',
                      }}
                    >
                      Sign In
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item style={{ flex: 1 }}>
                    <Nav.Link
                      active={activeTab === 'signup'}
                      onClick={handleSignUp}
                      className="text-center"
                      style={{ borderRadius: '6px', fontWeight: '500', color: '#666' }}
                    >
                      Sign Up
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
                {error && (
                  <Alert variant="danger" className="mb-3">
                    {error}
                  </Alert>
                )}
                <Form onSubmit={handleLogin}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ fontWeight: '500', color: '#333' }}>
                      Email Address
                    </Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{
                        borderRadius: '8px',
                        border: '1px solid #e0e0e0',
                        padding: '12px 16px',
                        fontSize: '14px',
                      }}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ fontWeight: '500', color: '#333' }}>
                      Password
                    </Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{
                        borderRadius: '8px',
                        border: '1px solid #e0e0e0',
                        padding: '12px 16px',
                        fontSize: '14px',
                      }}
                      required
                    />
                  </Form.Group>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <Form.Check
                      type="checkbox"
                      id="remember-me"
                      label="Remember me"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      style={{ fontSize: '14px', color: '#666' }}
                    />
                    <Button
                      variant="link"
                      onClick={handleForgotPassword}
                      className="p-0 text-decoration-none"
                      style={{ fontSize: '14px', color: '#4285F4' }}
                    >
                      Forgot password?
                    </Button>
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-100 mb-4"
                    disabled={loading}
                    style={{
                      backgroundColor: '#4285F4',
                      borderColor: '#4285F4',
                      borderRadius: '8px',
                      fontWeight: '500',
                      padding: '12px',
                    }}
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </Button>
                  <div className="text-center mb-4">
                    <div className="d-flex align-items-center">
                      <hr className="flex-grow-1" />
                      <span className="px-3 text-muted" style={{ fontSize: '14px' }}>
                        Or continue with
                      </span>
                      <hr className="flex-grow-1" />
                    </div>
                  </div>
                  <div className="d-grid gap-2">
                    <Button
                      variant="outline-secondary"
                      className="d-flex align-items-center justify-content-center"
                      style={{
                        borderRadius: '8px',
                        padding: '12px',
                        fontWeight: '500',
                        borderColor: '#e0e0e0',
                      }}
                    >
                      <FaGoogle className="me-2" style={{ color: '#4285F4' }} />
                      Continue with Google
                    </Button>
                    <Button
                      variant="outline-secondary"
                      className="d-flex align-items-center justify-content-center"
                      style={{
                        borderRadius: '8px',
                        padding: '12px',
                        fontWeight: '500',
                        borderColor: '#e0e0e0',
                      }}
                    >
                      <FaGithub className="me-2" style={{ color: '#333' }} />
                      Continue with GitHub
                    </Button>
                  </div>
                </Form>
                <div className="text-center mt-4">
                  <small className="text-muted" style={{ fontSize: '12px' }}>
                    By continuing with social login, you agree to our{' '}
                    <a href="#" className="text-decoration-none" style={{ color: '#4285F4' }}>
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-decoration-none" style={{ color: '#4285F4' }}>
                      Privacy Policy
                    </a>
                  </small>
                </div>
              </Card.Body>
            </Card>
            <div className="text-center mt-4">
              <small className="text-muted">© 2024 DocuAI. All rights reserved.</small>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SignIn;

