import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DirectoryProvider } from './context/DirectoryContext';
import { CommandSearchModal } from './components/CommandSearchModal';
import { CompareModal } from './components/CompareModal';
import { CompareTray } from './components/CompareTray';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ExplorePage } from './pages/ExplorePage';
import { HomePage } from './pages/HomePage';
import { SubmitToolPage } from './pages/SubmitToolPage';
import { ToolDetailsPage } from './pages/ToolDetailsPage';

export const App: React.FC = () => {
  return (
    <DirectoryProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/tools/:slug" element={<ToolDetailsPage />} />
              <Route path="/submit" element={<SubmitToolPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <CommandSearchModal />
          <CompareTray />
          <CompareModal />
        </div>
      </BrowserRouter>
    </DirectoryProvider>
  );
};

export default App;
