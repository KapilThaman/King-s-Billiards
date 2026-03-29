import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Receipt } from 'lucide-react';

export default function BillingModal({ table, finalDuration, onClose }) {
  const { updateTable, addHistory } = useContext(AppContext);

  const hours = finalDuration / (1000 * 60 * 60);
  const subtotal = hours * table.rate;
  const tax = subtotal * 0.12;
  const amount = subtotal + tax;
  
  const handleCheckout = () => {
    addHistory({
      tableId: table.id,
      name: table.name,
      type: table.type,
      date: new Date().toLocaleDateString(),
      startTimeStr: new Date(Date.now() - finalDuration).toLocaleTimeString(), 
      endTimeStr: new Date().toLocaleTimeString(),
      durationStr: formatFinalTime(finalDuration),
      rate: table.rate,
      amount: amount
    });

    updateTable(table.id, {
      status: 'Available',
      startTime: null,
      elapsedTime: 0
    });
    
    onClose();
  };

  const formatFinalTime = (ms) => {
    const totalMinutes = Math.floor(ms / 60000);
    const hrs = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return `${hrs}h ${mins}m`;
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel">
        <div className="modal-header">
          <h2><Receipt size={24} className="icon-mr"/> Session Summary</h2>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        
        <div className="receipt-body">
          <div className="receipt-row">
            <span>Table:</span>
            <strong>{table.name}</strong>
          </div>
          <div className="receipt-row">
            <span>Rate:</span>
            <strong>${table.rate}/hr</strong>
          </div>
          <div className="receipt-row">
            <span>Billable Time:</span>
            <strong>{formatFinalTime(finalDuration)}</strong>
          </div>
          <div className="receipt-row">
            <span>Subtotal:</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <div className="receipt-row">
            <span>Tax (12%):</span>
            <strong>${tax.toFixed(2)}</strong>
          </div>
          <div className="divider"></div>
          <div className="receipt-row total">
            <span>Total Amount:</span>
            <span className="total-amt">${amount.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary checkout-btn" onClick={handleCheckout}>
            Complete & Pay
          </button>
        </div>
      </div>
    </div>
  );
}
