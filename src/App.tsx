import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServiceFulfillmentPage } from './pages/ServiceFulfillmentPage';
import { ServiceShippingPage } from './pages/ServiceShippingPage';
import { ServiceEcomMaterialsPage } from './pages/ServiceEcomMaterialsPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { NewsAndCareersPage } from './pages/NewsAndCareersPage';
import { TermsPage } from './pages/TermsPage';

const AppLayout: React.FC = () => {
  const { pathname, hash } = useLocation();
  const isSafeerMode = pathname === '/' || pathname === '/about-us' || pathname === '/dich-vu/fulfillment';

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return (
    <div className={isSafeerMode ? 'min-h-screen bg-[#f8f8f8]' : 'min-h-screen flex flex-col bg-ifg-surface text-ifg-navy'}>
      {!isSafeerMode && <Navbar />}
      <main className={isSafeerMode ? '' : 'flex-1'}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dich-vu/fulfillment" element={<ServiceFulfillmentPage />} />
          <Route path="/dich-vu/van-chuyen" element={<ServiceShippingPage />} />
          <Route path="/dich-vu/nguyen-lieu-ecom" element={<ServiceEcomMaterialsPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/tin-tuc" element={<NewsAndCareersPage />} />
          <Route path="/dieu-khoan" element={<TermsPage />} />
        </Routes>
      </main>
      {!isSafeerMode && <Footer />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
