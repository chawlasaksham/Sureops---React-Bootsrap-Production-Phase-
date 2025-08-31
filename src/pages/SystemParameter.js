import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { FaQuestionCircle } from 'react-icons/fa';
import { getSystemParameters, updateSystemParameters } from '../services/systemParameterAPI';

const SystemParameter = () => {
    const [form, setForm] = useState({});
    const [initialFormState, setInitialFormState] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const apiToFormMap = {
        schedulerTime: 'schedulerTimer',
        leaseTaxCode: 'leaseTaxCode',
        vesselconProcessLimit: 'vesselConfigLimit',
        rowToDisplay: 'rowsToDisplay',
        linkToDisplay: 'linkToDisplay',
        rowToAdd: 'rowsToAdd',
        lovRowToDisplay: 'lovRowsToDisplay',
        lovlinkToDisplay: 'lovLinkToDisplay',
        oidserverName: 'oidServerName',
        oidBase: 'oidBase',
        oidadminUser: 'oidAdminUser',
        oidserverPort: 'oidServerPort',
        userDefaultGroup: 'userDefaultGroup',
        defaultDepartment: 'defaultDepartment',
        defaultPosition: 'defaultPosition',
        singleCharge: 'singleCharge',
        firstDayoftheWeek: 'firstDay',
        hourPerShift: 'hourPerShift',
        cnBillingFrequency: 'cnBillingFreq',
        billingDepartmentCode: 'billingDeptCode',
        basePriceList: 'basePriceList',
        nonContainerServiceOrder: 'nonContainerServiceOrder',
        ediMaeSchedulerONOFF: 'ediMaeScheduler',
        ediSchedulerONOFF: 'ediScheduler',
        upload_Logo: 'uploadLogo',
        company_Display_Name: 'companyDisplayName'
    };

    const formToApiMap = Object.fromEntries(Object.entries(apiToFormMap).map(([k, v]) => [v, k]));

    const fetchParameters = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            setSuccess(null);
            const data = await getSystemParameters();
            const formData = {};
            for (const [apiKey, formKey] of Object.entries(apiToFormMap)) {
                formData[formKey] = data[apiKey] !== null && data[apiKey] !== undefined ? data[apiKey] : '';
            }
            // Add any fields that are not in the API response but are in the form
            formData.supportMsg = '(SYSADMIN,:ITSUPPORTMSC)';
            
            setForm(formData);
            setInitialFormState(formData);
        } catch (err) {
            setError('Failed to load system parameters.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchParameters();
    }, [fetchParameters]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleFileChange = (e) => {
        // Handle file change separately if needed, e.g., for previews
        setForm({ ...form, uploadLogo: e.target.files[0] });
    };

    const handleClear = () => {
        setForm(initialFormState);
        setSuccess(null);
        setError(null);
    };

    const handleSave = async () => {
        const apiData = {};
        for (const [formKey, value] of Object.entries(form)) {
            const apiKey = formToApiMap[formKey];
            if (apiKey) {
                 // Handle file upload case
                if (formKey === 'uploadLogo' && value instanceof File) {
                    // You might need to handle file uploads differently,
                    // e.g., using FormData. This is a placeholder.
                    apiData[apiKey] = value.name; 
                } else {
                    apiData[apiKey] = value;
                }
            }
        }
        
        try {
            setLoading(true);
            setError(null);
            setSuccess(null);
            await updateSystemParameters(apiData);
            setSuccess('System parameters saved successfully!');
            // Refetch to update initial state
            fetchParameters();
        } catch (err) {
            setError('Failed to save system parameters.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    const renderFormField = (label, name, value, type = "text") => (
        <Form.Group as={Row} className="mb-2" controlId={name}>
            <Form.Label column sm={4} className="text-end">
                {label} <FaQuestionCircle color="#aaa" size="12" />
            </Form.Label>
            <Col sm={8}>
                {type === 'file' ? (
                     <Form.Control type="file" name={name} onChange={handleFileChange} />
                ) : type === 'select' ? (
                     <Form.Select name={name} value={value} onChange={handleChange}>
                        {/* Options should be populated dynamically if possible */}
                        <option value="">Select...</option>
                        <option value="true">True</option>
                        <option value="false">False</option>
                        <option value="Monday">Monday</option>
                        <option value="Sunday">Sunday</option>
                     </Form.Select>
                ) : (
                    <Form.Control type={type} name={name} value={value} onChange={handleChange} />
                )}
            </Col>
        </Form.Group>
    );

    if (loading && !Object.keys(form).length) {
        return <div className="text-center"><Spinner animation="border" /></div>;
    }

    return (
        <>
            <Row className="mb-3 align-items-center">
                <Col><h2>System Parameter</h2></Col>
            </Row>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            
            <div style={{ background: '#fff', padding: '2rem' }}>
                {renderFormField("Scheduler Timer", "schedulerTimer", form.schedulerTimer)}
                {renderFormField("Lease Tax Code", "leaseTaxCode", form.leaseTaxCode)}
                {renderFormField("Vessel Configuration Process Limit", "vesselConfigLimit", form.vesselConfigLimit)}
                {renderFormField("Rows to Display", "rowsToDisplay", form.rowsToDisplay)}
                {renderFormField("Rows to Add", "rowsToAdd", form.rowsToAdd)}
                {renderFormField("LOV Rows to Display", "lovRowsToDisplay", form.lovRowsToDisplay)}
                {renderFormField("LOV Link to Display", "lovLinkToDisplay", form.lovLinkToDisplay)}
                {renderFormField("OID Server Name", "oidServerName", form.oidServerName)}
                {renderFormField("OID Base", "oidBase", form.oidBase)}
                {renderFormField("OID Admin User", "oidAdminUser", form.oidAdminUser)}
                {renderFormField("OID Server Port", "oidServerPort", form.oidServerPort)}
                {renderFormField("User Default Group", "userDefaultGroup", form.userDefaultGroup)}
                {renderFormField("Default Department", "defaultDepartment", form.defaultDepartment)}
                {renderFormField("Default Position", "defaultPosition", form.defaultPosition)}
                {renderFormField("Single Charge", "singleCharge", form.singleCharge, 'select')}
                {renderFormField("First Day of The Week", "firstDay", form.firstDay, 'select')}
                {renderFormField("Hour per Shift", "hourPerShift", form.hourPerShift)}
                {renderFormField("CN Billing Frequency", "cnBillingFreq", form.cnBillingFreq)}
                {renderFormField("Billing Department Code", "billingDeptCode", form.billingDeptCode)}
                {renderFormField("Base Price List", "basePriceList", form.basePriceList)}
                {renderFormField("Non-Container Service Order", "nonContainerServiceOrder", form.nonContainerServiceOrder)}
                <Form.Group as={Row} className="mb-2">
                    <Form.Label column sm={4} className="text-end">EDI MAE Scheduler ON/OFF <FaQuestionCircle color="#aaa" size="12" /></Form.Label>
                    <Col sm={8}>
                        <Form.Check type="switch" id="edi-mae-switch" label={form.ediMaeScheduler} checked={form.ediMaeScheduler === 'ON'} onChange={(e) => setForm({...form, ediMaeScheduler: e.target.checked ? 'ON' : 'OFF' })}/>
                    </Col>
                </Form.Group>
                {renderFormField("Upload Logo", "uploadLogo", undefined, "file")}
                {renderFormField("Company Display Name", "companyDisplayName", form.companyDisplayName)}
                <Form.Group as={Row} className="mb-2">
                    <Form.Label column sm={4} className="text-end">
                    </Form.Label>
                    <Col sm={8}>
                        <Form.Control type="text" readOnly disabled value={form.supportMsg} />
                    </Col>
                </Form.Group>
            </div>
            <Row>
                <Col className="text-end mt-3">
                    <Button variant="light" className="me-2" onClick={handleClear} disabled={loading}>CLEAR</Button>
                    <Button variant="success" onClick={handleSave} disabled={loading}>
                        {loading ? <><Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Saving...</> : 'SAVE'}
                    </Button>
                </Col>
            </Row>
        </>
    );
};

export default SystemParameter; 