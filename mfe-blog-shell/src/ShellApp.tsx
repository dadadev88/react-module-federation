import React, { lazy, Suspense } from 'react';
import './ShellApp.css';
import { Header } from './components/Header/Header';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';

const BlogComment = lazy(() => import('blogComments/BlogComments'));
const HomeComponent = lazy(() => import('blogHome/BlogHome'));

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
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/comments/*" element={<BlogComment />} />
            <Route path="/home" element={<HomeComponent />} />
            <Route path="*" element={<Navigate to="/home" />} />
          </Routes>
        } />} />
      </Routes>
    </HashRouter>
  );
};

export default ShellApp;
