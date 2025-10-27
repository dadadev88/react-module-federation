import React, { lazy, Suspense } from 'react';
import { Header } from './components/Header/Header';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';

const BlogComment = lazy(() => import('mfeBlogComments/BlogComments'));
const HomeComponent = lazy(() => import('mfeBlogHome/BlogHome'));

const App: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <>
      <Header />
      <Suspense fallback={<div>Loading...</div>}>
        <main className="min-h-screen bg-gray-900">
          {children}
        </main>
      </Suspense>
    </>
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
            <Route path="/home/*" element={<HomeComponent />} />
            <Route path="*" element={<Navigate to="/home" />} />
          </Routes>
        } />} />
      </Routes>
    </HashRouter>
  );
};

export default ShellApp;
