import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Profile = () => {
    const user = JSON.parse(localStorage.getItem('CurrentUser'));
    const username = user ? user.username : 'sysadmin';

    const handleLogout = () => {
        localStorage.removeItem('CurrentUser');
        window.location.href = '/signin';
      };

    return (
        <Container className="py-4">
            <h2 className="mb-4">My Profile Settings</h2>
            <Card className="p-4">
                <Row>
                    <Col md={2} className="text-center">
                        <div style={{
                            width: '100px',
                            height: '100px',
                            backgroundColor: '#e9ecef',
                            borderRadius: '50%',
                            margin: '0 auto 1rem'
                        }}></div>
                        <Button variant="outline-secondary" size="sm">Choose File</Button>
                    </Col>
                    <Col md={10}>
                        <Form>
                            <Row>
                                <Col md={6} className="mb-3">
                                    <Form.Label>Your Full Name</Form.Label>
                                    <Form.Control type="text" defaultValue={username} disabled />
                                </Col>
                                <Col md={6} className="mb-3">
                                    <Form.Label>Pronouns</Form.Label>
                                    <Form.Control type="text" placeholder="Enter Pronouns" />
                                </Col>
                                <Col md={6} className="mb-3">
                                    <Form.Label>Role</Form.Label>
                                    <Form.Control type="text" placeholder="Enter Role" />
                                </Col>
                                <Col md={6} className="mb-3">
                                    <Form.Label>Department or Team</Form.Label>
                                    <Form.Control type="text" placeholder="Enter Department" />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" defaultValue={username} disabled />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <Form.Label>About Me</Form.Label>
                                    <Form.Control as="textarea" rows={3} placeholder="Enter Description" />
                                </Col>
                                <Col>
                                    <Button variant="primary">Update Profile</Button>
                                </Col>
                            </Row>
                        </Form>
                    </Col>
                </Row>
            </Card>

            <hr className="my-4" />

            <div>
                <p className="mb-2">
                    <strong>Password:</strong> Change Password for your account <Link to="/reset-password">Change password</Link>
                </p>
                <p className="mb-2">
                    <strong>Security:</strong> Logout of all sessions except this current browser <Button variant="link" size="sm" onClick={handleLogout}>Logout other sessions</Button>
                </p>
                <p>
                    <strong>Deactivation:</strong> Remove access to all organizations and workspace in CloudnSure <Button variant="link" size="sm" className="text-danger">Deactivate account</Button>
                </p>
            </div>
        </Container>
    );
};

export default Profile; 