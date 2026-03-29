import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import TableCard from './TableCard';
import './TableComponents.css';

export default function TableGrid() {
  const { tables } = useContext(AppContext);

  return (
    <div className="table-grid">
      {tables.map(table => (
        <TableCard key={table.id} table={table} />
      ))}
    </div>
  );
}
