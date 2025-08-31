import React from 'react';
import { Table, Form } from 'react-bootstrap';
import { BsThreeDotsVertical } from 'react-icons/bs';

const MenuTable = ({ menuItems, onEdit, onDelete, search }) => {
  const filtered = menuItems.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.path.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>
      <Table hover responsive bordered style={{ background: '#fff' }}>
        <thead>
          <tr>
            <th style={{ width: 40 }}></th>
            <th>No.</th>
            <th>Menu Item Name</th>
            <th>ID</th>
            <th>Sequence</th>
            <th>Module Name</th>
            <th>Menu Action Link</th>
            <th>Status</th>
            <th style={{ width: 80 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((item, idx) => (
            <tr key={item.id}>
              <td className="d-flex justify-content-center align-items-center">
                <BsThreeDotsVertical style={{ fontSize: 20, cursor: 'pointer' }} />
              </td>
              <td>{idx + 1}</td>
              <td>{item.name}</td>
              <td>{item.id}</td>
              <td>{item.sequence || ''}</td>
              <td>{item.moduleName || ''}</td>
              <td>{item.path}</td>
              <td>{item.status || 'Enable'}</td>
              <td className="d-flex justify-content-center align-items-center gap-2">
                <span
                  style={{ color: '#e67e22', cursor: 'pointer', fontSize: 18 }}
                  title="Edit"
                  onClick={() => onEdit(item)}
                >
                  ✏️
                </span>
                <span
                  style={{ color: '#e74c3c', cursor: 'pointer', fontSize: 18 }}
                  title="Delete"
                  onClick={() => onDelete(item)}
                >
                  🗑️
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="d-flex justify-content-between align-items-center mt-2">
        <button className="btn btn-outline-secondary btn-sm">Manage Columns</button>
        <div className="text-muted" style={{ fontSize: 13 }}>
          Users per page <b>10</b> &nbsp; 1 - {filtered.length} of {filtered.length} users
        </div>
      </div>
    </>
  );
};
export default MenuTable;
