import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Activity, PauseCircle, CheckCircle, DollarSign, Trash2 } from 'lucide-react';
import './SummaryCards.css';

export default function SummaryCards() {
  const { tables, history, clearHistory } = useContext(AppContext);

  const activeCount = tables.filter(t => t.status === 'Running').length;
  const pausedCount = tables.filter(t => t.status === 'Paused').length;
  const completedCount = history.filter(h => h.date === new Date().toLocaleDateString()).length;
  
  const todayRevenue = history
    .filter(h => h.date === new Date().toLocaleDateString())
    .reduce((sum, h) => sum + h.amount, 0);

  return (
    <div className="summary-cards-container">
      <div className="summary-card glass-panel running">
        <div className="summary-icon"><Activity size={24} /></div>
        <div className="summary-info">
          <h3>Active Tables</h3>
          <p className="summary-value">{activeCount}</p>
        </div>
      </div>
      
      <div className="summary-card glass-panel paused">
        <div className="summary-icon"><PauseCircle size={24} /></div>
        <div className="summary-info">
          <h3>Paused Tables</h3>
          <p className="summary-value">{pausedCount}</p>
        </div>
      </div>
      
      <div className="summary-card glass-panel completed">
        <div className="summary-icon"><CheckCircle size={24} /></div>
        <div className="summary-info">
          <h3>Completed Today</h3>
          <p className="summary-value">{completedCount}</p>
        </div>
      </div>
      
      <div className="summary-card glass-panel revenue">
        <div className="summary-icon"><DollarSign size={24} /></div>
        <div className="summary-info">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <h3>Today's Revenue</h3>
            <button className="reset-btn" onClick={clearHistory} title="Reset Revenue" style={{ background: 'rgba(255, 75, 75, 0.1)', border: '1px solid rgba(255, 75, 75, 0.3)', color: '#ff4b4b', cursor: 'pointer', padding: '6px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease' }}>
              <Trash2 size={16} />
            </button>
          </div>
          <p className="summary-value">${todayRevenue.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
