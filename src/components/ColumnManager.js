import React from 'react';
import { Dropdown, Form } from 'react-bootstrap';

const ColumnManager = ({ columns, visibleColumns, onColumnToggle, onSelectAll }) => {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="outline-secondary" size="sm" id="dropdown-basic">
        Manage Columns
      </Dropdown.Toggle>

      <Dropdown.Menu className="p-3" style={{ width: '250px' }}>
        <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="mb-0">Show Columns</h6>
            <button type="button" className="btn-close" style={{fontSize: '10px'}} onClick={() => document.body.click()}></button>
        </div>
        {columns.map(col => (
          <Form.Check
            key={col.key}
            type="checkbox"
            label={col.label}
            checked={visibleColumns[col.key]}
            onChange={() => onColumnToggle(col.key)}
          />
        ))}
        <Dropdown.Divider />
        <a href="#" onClick={onSelectAll} className="text-primary" style={{textDecoration: 'none'}}>SELECT ALL</a>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default ColumnManager; 