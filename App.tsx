
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import SolutionsPage from './pages/SolutionsPage';
import SectorsPage from './pages/SectorsPage';
import CasesPage from './pages/CasesPage';
import AboutPage from './pages/AboutPage';
import ContentPage from './pages/ContentPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solucoes" element={<SolutionsPage />} />
          <Route path="/setores" element={<SectorsPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/conteudos" element={<ContentPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
