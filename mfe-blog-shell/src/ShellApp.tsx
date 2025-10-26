import React, { lazy, Suspense } from 'react';
import './ShellApp.css';
import { Header } from './components/Header/Header';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';

const BlogComments = lazy(() => import('blogComments/BlogComments'));

const App: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <div className="ShellApp">
      <Header />
      <main>
        {children}
      </main>
    </div>
  );
};

const ShellApp: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="*" element={<App children={
          <Routes>
            <Route path="/comments/*" element={<BlogComments />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        } />} />
      </Routes>
    </HashRouter>
  );
};

export default ShellApp;
