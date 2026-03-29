import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Play, Pause, Square } from 'lucide-react';
import BillingModal from './BillingModal';

export default function TableCard({ table }) {
  const { updateTable } = useContext(AppContext);
  const [currentDuration, setCurrentDuration] = useState(table.elapsedTime);
  const [showBilling, setShowBilling] = useState(false);

  useEffect(() => {
    let interval;
    if (table.status === 'Running') {
      interval = setInterval(() => {
        const now = Date.now();
        const duration = table.elapsedTime + (now - table.startTime);
        setCurrentDuration(duration);
      }, 1000);
    } else {
      setCurrentDuration(table.elapsedTime);
    }
    return () => clearInterval(interval);
  }, [table.status, table.elapsedTime, table.startTime]);

  const handleStart = () => {
    updateTable(table.id, {
      status: 'Running',
      startTime: Date.now()
    });
  };

  const handlePause = () => {
    const now = Date.now();
    const newElapsed = table.elapsedTime + (now - table.startTime);
    updateTable(table.id, {
      status: 'Paused',
      elapsedTime: newElapsed,
      startTime: null
    });
  };

  const handleResume = () => {
    updateTable(table.id, {
      status: 'Running',
      startTime: Date.now()
    });
  };

  const triggerStop = () => {
    if (table.status === 'Running') {
      const now = Date.now();
      const newElapsed = table.elapsedTime + (now - table.startTime);
      updateTable(table.id, {
        status: 'Paused',
        elapsedTime: newElapsed,
        startTime: null
      });
    }
    setShowBilling(true);
  };

  const formatTime = (ms) => {
    if (!ms) return '00:00:00';
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const isActive = table.status === 'Running';
  const isPaused = table.status === 'Paused';
  const isAvailable = table.status === 'Available';
  
  const hours = currentDuration / (1000 * 60 * 60);
  const currentSubtotal = hours * table.rate;
  const currentTax = currentSubtotal * 0.12;
  const currentAmount = currentSubtotal + currentTax;

  return (
    <>
      <div className={`table-card glass-panel status-${table.status.toLowerCase()} type-${table.type}`}>
        <div className="card-header">
          <div className="table-name">
            <span className="table-icon">{table.type === 'snooker' ? '🔴' : '🎱'}</span>
            <h3>{table.name}</h3>
          </div>
          <span className="status-badge">{table.status}</span>
        </div>
        
        <div className="timer-display">
          {formatTime(currentDuration)}
        </div>
        
        <div className="rate-info">
          <span>${table.rate}/hr</span>
          <span className="current-amt">Est: ${currentAmount.toFixed(2)}</span>
        </div>
        
        <div className="card-controls">
          {isAvailable && (
            <button className="control-btn start" onClick={handleStart}>
              <Play size={18} /> Start
            </button>
          )}
          
          {isActive && (
             <button className="control-btn pause" onClick={handlePause}>
               <Pause size={18} /> Pause
             </button>
          )}

          {isPaused && (
             <button className="control-btn resume" onClick={handleResume}>
               <Play size={18} /> Resume
             </button>
          )}

          {(isActive || isPaused) && (
             <button className="control-btn stop" onClick={triggerStop}>
               <Square size={18} /> Stop
             </button>
          )}
        </div>
      </div>
      
      {showBilling && (
        <BillingModal 
          table={table} 
          finalDuration={isActive ? table.elapsedTime + (Date.now() - table.startTime) : table.elapsedTime}
          onClose={() => setShowBilling(false)} 
        />
      )}
    </>
  );
}
