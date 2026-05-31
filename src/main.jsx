import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import HomePage from './HomePage';
import ProductPage from './ProductPage';
import TechnologyPage from './TechnologyPage';
import IndustriesPage from './IndustriesPage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';
import PrivacyPolicyPage from './PrivacyPolicyPage';
import TermsOfServicePage from './TermsOfServicePage';
import NotFoundPage from './NotFoundPage';

// EN routes live at the root; KO routes are mirrored under /ko. Each route
// passes the locale it represents as `initialLocale`; pages derive their
// initial render locale from it and re-sync when the URL (prop) changes.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* English */}
        <Route path="/" element={<HomePage initialLocale="en" />} />
        <Route path="/product" element={<ProductPage initialLocale="en" />} />
        <Route path="/technology" element={<TechnologyPage initialLocale="en" />} />
        <Route path="/industries" element={<IndustriesPage initialLocale="en" />} />
        <Route path="/about" element={<AboutPage initialLocale="en" />} />
        <Route path="/contact" element={<ContactPage initialLocale="en" />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage initialLocale="en" />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage initialLocale="en" />} />

        {/* Korean */}
        <Route path="/ko" element={<HomePage initialLocale="ko" />} />
        <Route path="/ko/product" element={<ProductPage initialLocale="ko" />} />
        <Route path="/ko/technology" element={<TechnologyPage initialLocale="ko" />} />
        <Route path="/ko/industries" element={<IndustriesPage initialLocale="ko" />} />
        <Route path="/ko/about" element={<AboutPage initialLocale="ko" />} />
        <Route path="/ko/contact" element={<ContactPage initialLocale="ko" />} />
        <Route path="/ko/privacy-policy" element={<PrivacyPolicyPage initialLocale="ko" />} />
        <Route path="/ko/terms-of-service" element={<TermsOfServicePage initialLocale="ko" />} />

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
