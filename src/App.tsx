import { Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PortfolioContentProvider } from '@/context/PortfolioContentContext';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/HomePage';

const AdminPage = lazy(() => import('@/pages/AdminPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/admin"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[60vh] items-center justify-center bg-[#071426] font-mono text-xs uppercase tracking-[0.2em] text-[#AAB7C8]">
                  Loading Admin Panel...
                </div>
              }
            >
              <AdminPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[60vh] items-center justify-center bg-[#071426] font-mono text-xs uppercase tracking-[0.2em] text-[#AAB7C8]">
                  Loading...
                </div>
              }
            >
              <NotFoundPage />
            </Suspense>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <PortfolioContentProvider>
      <BrowserRouter>
        <MainLayout>
          <AnimatedRoutes />
        </MainLayout>
      </BrowserRouter>
    </PortfolioContentProvider>
  );
}

export default App;
