import React from 'react';
import { Table, Button } from 'react-bootstrap';

const MenuTable = ({ menuItems, onEdit, onDelete, search }) => {
  const filtered = menuItems.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.path.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>#</th>
          <th>Menu Name</th>
          <th>Path</th>
          <th>Icon</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {filtered.map((item, idx) => (
          <tr key={item.id}>
            <td>{idx + 1}</td>
            <td>{item.name}</td>
            <td>{item.path}</td>
            <td>{item.icon}</td>
            <td>
              <Button variant="warning" size="sm" onClick={() => onEdit(item)} className="me-2">Edit</Button>
              <Button variant="danger" size="sm" onClick={() => onDelete(item)}>Delete</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
export default MenuTable;
