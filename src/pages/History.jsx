import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import './History.css';

export default function History() {
  const { history } = useContext(AppContext);

  return (
    <div className="history-page">
      <h2 className="section-title">Session History</h2>
      {history.length === 0 ? (
        <div className="empty-state glass-panel">
          <p>No completed sessions yet.</p>
        </div>
      ) : (
        <div className="history-table-container glass-panel">
          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Table</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Duration</th>
                <th>Rate</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {history.map((session, index) => (
                <tr key={index}>
                  <td>{session.date}</td>
                  <td>
                    <span className={`table-type-badge ${session.type}`}>
                      {session.name}
                    </span>
                  </td>
                  <td>{session.startTimeStr}</td>
                  <td>{session.endTimeStr}</td>
                  <td>{session.durationStr}</td>
                  <td>${session.rate}/hr</td>
                  <td className="amount-col">${session.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
