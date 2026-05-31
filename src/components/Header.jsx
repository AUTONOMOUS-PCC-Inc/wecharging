import React from 'react';
import { Link } from 'react-router-dom';
import { commonTranslations } from '../lib/commonTranslations';
import { localizedHref } from '../lib/localizedHref';

const NAV_ITEMS = [
  { key: 'product', path: '/product' },
  { key: 'technology', path: '/technology' },
  { key: 'industries', path: '/industries' },
  { key: 'about', path: '/about' },
];

const navLinkClass = (isActive) =>
  isActive ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-900';

// Sticky top header: logo + desktop nav + EN/KO toggle + Request a Demo CTA,
// collapsing to a hamburger button below md. The mobile drawer itself lives in
// <MobileMenu />; this component only triggers it via onOpenMobileMenu.
const Header = ({ locale, currentPage, onToggleLocale, onOpenMobileMenu }) => {
  const t = commonTranslations[locale];

  return (
    <>
      {/* Skip to content link for accessibility (in-page anchor, stays an <a>) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:text-white focus:px-4 focus:py-2"
        style={{ backgroundColor: '#2F80ED' }}
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to={localizedHref('/', locale)} className="text-2xl font-bold" style={{ color: '#0B1220' }}>WeCharging</Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-8 text-sm">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                to={localizedHref(item.path, locale)}
                className={navLinkClass(currentPage === item.key)}
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>

          {/* Desktop language toggle + CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-sm text-gray-600 flex items-center space-x-1">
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
              className="px-4 py-2 text-white rounded text-sm"
              style={{ backgroundColor: '#2F80ED' }}
            >
              {t.nav.requestDemo}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button onClick={onOpenMobileMenu} className="md:hidden" aria-label="Open mobile menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;
