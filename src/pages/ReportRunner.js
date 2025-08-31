import React, { useState, useEffect, useCallback } from 'react';
import { Row, Col, Card, Button, Badge, Modal, Form, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { fetchAllReports, runReport, downloadFile } from '../services/reportRunnerAPI';
import { FaDatabase, FaLink } from 'react-icons/fa';

const ReportRunnerModal = ({ show, onHide, report, onRun }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (show) {
            setError(null); // Reset error when modal is shown
        }
    }, [show]);

    const handleRunReport = async () => {
        if (!report) return;
        setLoading(true);
        setError(null);
        try {
            await onRun(report);
            onHide(); // Close modal on success
        } catch (err) {
            setError('Failed to run or download the report. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!report) return null;

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Run Report: {report.reportName}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {error && <Alert variant="danger">{error}</Alert>}
                <p><strong>Report Name:</strong> {report.reportName}</p>
                <p><strong>Description:</strong> {report.description}</p>
                <p><strong>Type:</strong> <Badge bg={report.isSql ? 'info' : 'warning'} text="dark">{report.isSql ? 'SQL' : 'URL'}</Badge></p>
            </Modal.Body>
            <Modal.Footer>
                {error ? (
                    <Button variant="secondary" onClick={onHide}>Close</Button>
                ) : (
                    <>
                        <Button variant="secondary" onClick={onHide}>Cancel</Button>
                        <Button variant="primary" onClick={handleRunReport} disabled={loading}>
                            {loading ? <><Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Running...</> : 'Run Report'}
                        </Button>
                    </>
                )}
            </Modal.Footer>
        </Modal>
    );
};

const ReportRunner = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const navigate = useNavigate();

  const fetchReports = useCallback(async () => {
    try {
        setLoading(true);
        setError(null);
        const data = await fetchAllReports();
        setReports(Array.isArray(data) ? data : []);
    } catch (err) {
        setError('Failed to load reports.');
    } finally {
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleCardClick = (report) => {
    setSelectedReport(report);
    setShowModal(true);
  };

  const handleRunAndDownload = async (report) => {
    const reportData = await runReport(report.id);
    // Assuming the API returns a list of objects to be converted
    // And the file format is hardcoded to excel for now
    await downloadFile('excel', reportData, report.name);
  };

  return (
    <>
      <Row className="mb-3 align-items-center">
        <Col><h2>All Reports</h2></Col>
        <Col className="text-end">
          <Button className="me-2" onClick={() => navigate('/report')}>+REPORT BUILDER (SQL)</Button>
          <Button onClick={() => navigate('/reportbuilderurl')}>+REPORT BUILDER (URL)</Button>
        </Col>
      </Row>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      {loading ? (
          <div className="text-center"><Spinner animation="border" /></div>
      ) : (
        <Row>
            {reports.map(r => (
            <Col md={4} lg={3} className="mb-4" key={r.id}>
                <Card className="h-100 shadow-sm" onClick={() => handleCardClick(r)} style={{ cursor: 'pointer' }}>
                <Card.Header style={{
                    backgroundColor: 'white',
                    padding: '0.5rem 1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: 'none'
                }}>
                    <div className="d-flex align-items-center">
                        {r.isSql ? <FaDatabase style={{ marginRight: '8px', color: '#0d6efd' }} /> : <FaLink style={{ marginRight: '8px', color: '#fd7e14' }} />}
                        <span style={{ fontWeight: '500' }}>{r.isSql ? 'SQL Report' : 'URL Report'}</span>
                    </div>
                    <Badge
                        className="d-inline-flex align-items-center"
                        style={{
                            backgroundColor: r.active ? '#0d6efd' : '#dc3545',
                            color: '#fff',
                            padding: '0.35em 0.65em',
                            fontWeight: '600',
                            borderRadius: '1rem'
                        }}
                    >
                        <span style={{
                            display: 'inline-block',
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: r.active ? '#198754' : '#fff',
                            marginRight: '6px'
                        }}></span>
                        {r.active ? 'Active' : 'Inactive'}
                    </Badge>
                </Card.Header>
                <Card.Body>
                    <Card.Title>{r.reportName}</Card.Title>
                    <Card.Text className="text-muted">{r.description}</Card.Text>
                </Card.Body>
                <Card.Footer className="d-flex align-items-center justify-content-between bg-white border-top-0 pt-0">
                    <span className="text-muted" style={{ fontSize: 13 }}>
                        Updated: {r.updatedAt ? new Date(r.updatedAt).toLocaleDateString() : 'N/A'}
                    </span>
                </Card.Footer>
                </Card>
            </Col>
            ))}
        </Row>
      )}

      <ReportRunnerModal 
        show={showModal}
        onHide={() => setShowModal(false)}
        report={selectedReport}
        onRun={handleRunAndDownload}
      />
    </>
  );
};

export default ReportRunner; 