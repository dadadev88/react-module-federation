import React from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { HomeApp } from './components/Home';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeApp />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default App;