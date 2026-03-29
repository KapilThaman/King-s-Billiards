import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const initialTables = [
  { id: 't1', name: 'Snooker Table 1', type: 'snooker', status: 'Available', rate: 20, startTime: null, elapsedTime: 0 },
  { id: 't2', name: 'Snooker Table 2', type: 'snooker', status: 'Available', rate: 20, startTime: null, elapsedTime: 0 },
  { id: 't3', name: 'Snooker Table 3', type: 'snooker', status: 'Available', rate: 20, startTime: null, elapsedTime: 0 },
  { id: 't4', name: 'Snooker Table 4', type: 'snooker', status: 'Available', rate: 20, startTime: null, elapsedTime: 0 },
  { id: 'p1', name: 'Pool Table 1', type: 'pool', status: 'Available', rate: 17, startTime: null, elapsedTime: 0 },
  { id: 'p2', name: 'Pool Table 2', type: 'pool', status: 'Available', rate: 17, startTime: null, elapsedTime: 0 },
  { id: 'p3', name: 'Pool Table 3', type: 'pool', status: 'Available', rate: 17, startTime: null, elapsedTime: 0 },
  { id: 'p4', name: 'Pool Table 4', type: 'pool', status: 'Available', rate: 17, startTime: null, elapsedTime: 0 },
];

export const AppProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('kb_auth') === 'true';
  });

  const [tables, setTables] = useState(() => {
    const saved = localStorage.getItem('kb_tables');
    return saved ? JSON.parse(saved) : initialTables;
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('kb_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('kb_auth', isAuthenticated);
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('kb_tables', JSON.stringify(tables));
  }, [tables]);

  useEffect(() => {
    localStorage.setItem('kb_history', JSON.stringify(history));
  }, [history]);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  const updateTable = (id, updates) => {
    setTables(tables.map(t => t.id === id ? { ...t, ...updates } : t));
  };
  
  const addHistory = (session) => {
    setHistory([session, ...history]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <AppContext.Provider value={{
      isAuthenticated, login, logout,
      tables, updateTable, setTables,
      history, addHistory, clearHistory
    }}>
      {children}
    </AppContext.Provider>
  );
};
