import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainLayout } from './components/layout/MainLayout';
import { Home } from './pages/Home';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="search" element={<div className="p-10 text-center text-text-secondary">Search coming soon...</div>} />
            <Route path="library" element={<div className="p-10 text-center text-text-secondary">Library coming soon...</div>} />
            <Route path="album/:id" element={<div className="p-10 text-center text-text-secondary">Album view coming soon...</div>} />
            <Route path="artist/:id" element={<div className="p-10 text-center text-text-secondary">Artist view coming soon...</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
