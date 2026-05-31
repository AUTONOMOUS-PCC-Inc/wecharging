import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { commonTranslations } from '../lib/commonTranslations';
import { localizedHref } from '../lib/localizedHref';

const NAV_ITEMS = [
  { key: 'product', path: '/product' },
  { key: 'technology', path: '/technology' },
  { key: 'industries', path: '/industries' },
  { key: 'about', path: '/about' },
];

const navLinkClass = (isActive) =>
  isActive ? 'text-gray-900 font-semibold' : 'text-gray-600';

// Right-slide drawer for mobile (< md). Renders nothing when closed.
// Owns its own ESC-to-close listener; closes on overlay click or the X button.
// Links use react-router <Link> and call onClose so the drawer dismisses on
// SPA navigation (a full-page reload used to hide it implicitly).
const MobileMenu = ({ isOpen, onClose, locale, currentPage, onToggleLocale }) => {
  const t = commonTranslations[locale];

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEscapeKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} aria-hidden="true"></div>
      <div className="fixed right-0 top-0 bottom-0 w-64 bg-white shadow-xl p-6 flex flex-col">
        <div className="flex justify-between items-center mb-8">
          <div className="text-xl font-bold" style={{ color: '#0B1220' }}>WeCharging</div>
          <button onClick={onClose} aria-label="Close mobile menu"><X size={24} /></button>
        </div>
        <nav className="flex flex-col space-y-4 mb-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              to={localizedHref(item.path, locale)}
              className={navLinkClass(currentPage === item.key)}
              onClick={onClose}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-6 border-t border-gray-100">
          <div className="flex items-center space-x-4 mb-6">
            <button
              onClick={() => onToggleLocale('en')}
              aria-pressed={locale === 'en'}
              aria-label="Switch to English"
              style={{ color: locale === 'en' ? '#0B1220' : '#999', fontWeight: locale === 'en' ? 'bold' : 'normal' }}
            >
              EN
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => onToggleLocale('ko')}
              aria-pressed={locale === 'ko'}
              aria-label="Switch to Korean"
              style={{ color: locale === 'ko' ? '#0B1220' : '#999', fontWeight: locale === 'ko' ? 'bold' : 'normal' }}
            >
              KO
            </button>
          </div>
          <Link
            to={localizedHref('/contact', locale)}
            className="block text-center px-4 py-3 text-white rounded"
            style={{ backgroundColor: '#2F80ED' }}
            onClick={onClose}
          >
            {t.nav.requestDemo}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
