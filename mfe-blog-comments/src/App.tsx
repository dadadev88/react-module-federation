import React from 'react';
import { FacebookComments } from './components/FacebookComments/FacebookComments';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { XComments } from './components/XComments/XComments';
import './App.css';

const Header = () => {
  const location = useLocation();

  return (
    <header className="CommentsHeader">
      <nav>
        <ul>
          <li className={location.pathname === "/comments/facebook" ? "active" : "" + "header-link"}>
            <Link className="header-link" to="/comments/facebook">Facebook</Link>
          </li>
          <li className={location.pathname === "/comments/x" ? "active" : "" + "header-link"}>
            <Link className="header-link" to="/comments/x">X</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

const BlogCommentsApp: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <>
      <Header />
      {children}
    </>
  );
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="*" element={
        <BlogCommentsApp children={
          <Routes>
            <Route path="/facebook" element={<FacebookComments />} />
            <Route path="/x" element={<XComments />} />
            <Route path="*" element={<Navigate to="/comments/facebook" />} />
          </Routes>
        } />
      } />
    </Routes>
  );
};

export default App;