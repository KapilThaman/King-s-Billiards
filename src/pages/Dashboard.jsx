import React from 'react';
import SummaryCards from '../components/SummaryCards';
import TableGrid from '../components/TableGrid';

export default function Dashboard() {
  return (
    <div className="dashboard-page" style={{ animation: 'fadeIn 0.4s ease' }}>
      <SummaryCards />
      <div className="dashboard-section" style={{ marginTop: '2.5rem' }}>
        <h2 className="section-title" style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: '500' }}>Live Tables</h2>
        <TableGrid />
      </div>
    </div>
  );
}
