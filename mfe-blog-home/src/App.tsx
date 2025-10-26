import React from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import './App.css';

const HomeApp: React.FC<{children?: React.ReactNode}> = ({children}) => {
  return (
    <section>
      <h1>Home App</h1>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci, quasi delectus! Maiores consectetur corrupti iusto earum, minus quis aliquid saepe aliquam ex officia accusamus, cupiditate pariatur, perspiciatis consequuntur molestias sint.
    </section>
  );
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="*" element={
        <HomeApp children={
          <Routes>
            <Route path="/" element={<HomeApp />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        } />
      } />
    </Routes>
  );
};

export default App;