import React from 'react';
import { commonTranslations } from '../lib/commonTranslations';

// Yellow banner offered to first-time visitors whose browser language is Korean.
// Renders nothing unless `show` is true.
const LanguageBanner = ({ show, locale, onSwitchToKorean, onDismiss }) => {
  if (!show) return null;
  const t = commonTranslations[locale];

  return (
    <div className="bg-yellow-50 border-b border-yellow-200 px-6 py-3">
      <div className="container mx-auto flex justify-between items-center">
        <p className="text-gray-800">{t.languageBanner.message}</p>
        <div className="flex space-x-3">
          <button
            onClick={onSwitchToKorean}
            className="px-4 py-2 text-white rounded"
            style={{ backgroundColor: '#2F80ED' }}
          >
            {t.languageBanner.korean}
          </button>
          <button
            onClick={onDismiss}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded"
          >
            {t.languageBanner.dismiss}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageBanner;
