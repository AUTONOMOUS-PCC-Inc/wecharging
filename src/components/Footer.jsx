import React from 'react';
import { Link } from 'react-router-dom';
import { commonTranslations } from '../lib/commonTranslations';
import { localizedHref } from '../lib/localizedHref';

const QUICK_LINKS = [
  { key: 'product', path: '/product' },
  { key: 'technology', path: '/technology' },
  { key: 'industries', path: '/industries' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' },
];

// Light four-column footer: company, contact, quick links, legal, plus a
// copyright row. Legal links remain "#" placeholders until Phase 4.
const Footer = ({ locale }) => {
  const t = commonTranslations[locale];

  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8 text-left">
          <div>
            <h4 className="font-bold mb-4" style={{ color: '#0B1220' }}>{t.footer.company}</h4>
            <p className="text-sm text-gray-600">{t.footer.address}</p>
          </div>
          <div>
            <h4 className="font-bold mb-4" style={{ color: '#0B1220' }}>{t.footer.contactLabel}</h4>
            <p className="text-sm text-gray-600">{t.footer.phone}</p>
          </div>
          <div>
            <h4 className="font-bold mb-4" style={{ color: '#0B1220' }}>{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.key}>
                  <Link to={localizedHref(item.path, locale)} className="text-gray-600 hover:text-gray-900">{t.nav[item.key]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4" style={{ color: '#0B1220' }}>{t.footer.legal}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to={localizedHref('/privacy-policy', locale)} className="text-gray-600 hover:text-gray-900">{t.footer.privacyPolicy}</Link></li>
              <li><Link to={localizedHref('/terms-of-service', locale)} className="text-gray-600 hover:text-gray-900">{t.footer.termsOfService}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
