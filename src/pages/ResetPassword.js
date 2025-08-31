import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, InputGroup, Card } from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const ResetPassword = () => {
    const [oldPasswordVisible, setOldPasswordVisible] = useState(false);
    const [newPasswordVisible, setNewPasswordVisible] = useState(false);
    const [reenterPasswordVisible, setReenterPasswordVisible] = useState(false);
    const user = JSON.parse(localStorage.getItem('CurrentUser'));
    const username = user ? user.username : 'sysadmin';
    const navigate = useNavigate();

    return (
        <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
            <Card style={{ width: '450px', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
                <Card.Body>
                    <div className="text-center mb-4">
                        <h2 style={{ color: '#0d6efd' }}>Please Reset Your Password</h2>
                        <p className="text-muted">you&apos;re signed in as {username}</p>
                    </div>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Enter Old Password</Form.Label>
                            <InputGroup>
                                <Form.Control type={oldPasswordVisible ? 'text' : 'password'} placeholder="Enter Old Password" />
                                <Button variant="outline-secondary" onClick={() => setOldPasswordVisible(!oldPasswordVisible)}>
                                    {oldPasswordVisible ? <FaEyeSlash /> : <FaEye />}
                                </Button>
                            </InputGroup>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Enter New Password</Form.Label>
                            <InputGroup>
                                <Form.Control type={newPasswordVisible ? 'text' : 'password'} placeholder="Enter New Password" />
                                <Button variant="outline-secondary" onClick={() => setNewPasswordVisible(!newPasswordVisible)}>
                                    {newPasswordVisible ? <FaEyeSlash /> : <FaEye />}
                                </Button>
                            </InputGroup>
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label>Re-Enter New Password</Form.Label>
                            <InputGroup>
                                <Form.Control type={reenterPasswordVisible ? 'text' : 'password'} placeholder="Re-Enter New Password" />
                                <Button variant="outline-secondary" onClick={() => setReenterPasswordVisible(!reenterPasswordVisible)}>
                                    {reenterPasswordVisible ? <FaEyeSlash /> : <FaEye />}
                                </Button>
                            </InputGroup>
                        </Form.Group>

                        <div className="d-grid">
                            <Button variant="primary" style={{ backgroundColor: '#e6e6ff', color: '#0d6efd', border: 'none' }} disabled>CONTINUE</Button>
                        </div>

                        <Row className="mt-3">
                            <Col>
                                <Button variant="outline-primary" className="w-100" onClick={() => navigate('/dashboard')}>Go to Home</Button>
                            </Col>
                            <Col>
                                <Button variant="outline-primary" className="w-100" onClick={() => navigate('/signin')}>Login</Button>
                            </Col>
                        </Row>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default ResetPassword; 